# enric-cv

CV web personal de Enric Guinovart (`enric.abstractraven.com`). Repo **público**. Ver README para estructura y comandos.

## Reglas

- **Solo hechos comprobables.** Ninguna cifra, fecha, cargo o tecnología que no esté confirmada por el autor o por sus repos. Ante la duda, preguntar.
- **Clientes:** solo se nombran los que tienen caso público en abstractraven.com (Study FP, Mareva Mallorca, Jimmy Cruck). Ningún otro cliente sin permiso confirmado.
- **Sin datos personales de más:** ni teléfono ni dirección postal en la web ni en el PDF.
- **Tres idiomas a la vez:** todo texto nuevo o cambiado va en castellano, catalán e inglés (`src/content.ts`).
- **PDF al día:** tras cambiar contenido o estilos, `npm run pdf` y comprobar que cada PDF sigue ocupando dos páginas.
- El diseño sigue el de abstractraven.com (fondo oscuro, Geist, un solo color de acento). Respetar `prefers-reduced-motion` y que todo funcione sin JS.
- No hacer push, desplegar ni tocar Cloudflare sin que el autor lo pida. Commits solo a nombre del autor, sin `Co-Authored-By` ni atribuciones a IA.
