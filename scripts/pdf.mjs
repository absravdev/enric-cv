// Genera los tres PDF del CV (public/cv-enric-guinovart-{es,ca,en}.pdf) a partir de dist/,
// imprimiendo cada página con Chrome o Edge sin ventana. Uso: npm run pdf
import { spawn } from "node:child_process";
import { existsSync, readFileSync, copyFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const PAGES = { es: "/", ca: "/ca", en: "/en" };
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];
const browser = candidates.find((p) => p && existsSync(p));
if (!browser) {
  console.error("No encuentro Chrome ni Edge. Indica la ruta con la variable CHROME_PATH.");
  process.exit(1);
}

const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const tries = path === "/" ? ["/index.html"] : [path, `${path}.html`];
  const file = tries.map((t) => join(dist, t)).find((f) => f.startsWith(dist) && existsSync(f) && extname(f));
  if (!file) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const port = server.address().port;

let failed = false;
for (const [lang, path] of Object.entries(PAGES)) {
  const name = `cv-enric-guinovart-${lang}.pdf`;
  const out = join(root, "public", name);
  // asíncrono: el navegador le pide la página a este mismo proceso
  const status = await new Promise((done) => {
    const child = spawn(
      browser,
      ["--headless=new", "--disable-gpu", "--no-sandbox", "--no-pdf-header-footer", `--print-to-pdf=${out}`, `http://127.0.0.1:${port}${path}`],
      { stdio: "ignore", timeout: 90_000 },
    );
    child.on("exit", done).on("error", () => done(1));
  });
  if (status !== 0 || !existsSync(out)) {
    console.error(`Fallo al generar ${name}`);
    failed = true;
    continue;
  }
  copyFileSync(out, join(dist, name));
  console.log(`OK  public/${name}`);
}
server.close();
process.exit(failed ? 1 : 0);
