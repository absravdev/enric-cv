// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://enric.abstractraven.com",
  // URLs sin barra final: /ca -> dist/ca.html
  trailingSlash: "never",
  build: { format: "file" },
  compressHTML: false,
});
