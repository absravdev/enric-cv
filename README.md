# enric-cv

CV web de **Enric Guinovart**, publicado en [enric.abstractraven.com](https://enric.abstractraven.com). Una sola página en castellano (`/`), catalán (`/ca`) e inglés (`/en`), con su versión en PDF.

Astro (sitio estático) con CSS propio, sobre Cloudflare Workers (solo archivos estáticos, sin Worker).

## Dónde está cada cosa

- `src/content.ts`: **todo el contenido**, en los tres idiomas. Para cambiar un texto, un proyecto o un enlace, se toca solo aquí.
- `src/components/Cv.astro`: la página.
- `src/styles/global.css`: estilos de pantalla y, al final, los de papel (impresión y PDF).
- `scripts/pdf.mjs`: genera los tres PDF en `public/`.

## Puesta en marcha

```bash
npm install
npm run dev
```

## Después de cambiar el contenido

```bash
npm run pdf
```

Compila la web y vuelve a generar `public/cv-enric-guinovart-{es,ca,en}.pdf` imprimiendo cada página con Chrome o Edge. Los PDF se guardan en el repo: hay que regenerarlos y subirlos junto con el cambio, o la web y el PDF dirán cosas distintas. Tienen que seguir ocupando dos páginas.

## Despliegue

Cada push a `main` despliega con Cloudflare Workers Builds (Worker `enric-cv`, dominio `enric.abstractraven.com`).
