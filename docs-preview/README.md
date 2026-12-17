# Preview del tema de documentación (`/docs`)

Sandbox Docusaurus v3.9.2 que sirve como **vista previa** del tema `docs-theme/custom.css` dentro de la web, en la ruta `/docs`.

- `docs/`: copia de las páginas públicas de https://doc.conexusit.com (snapshot solo para la demo; la fuente de verdad sigue siendo el sitio oficial).
- `sidebars.js`: navegación equivalente a la del sitio oficial.
- `docusaurus.config.js`: `baseUrl: '/docs/'`, modo oscuro por defecto, `noindex, nofollow` para la vista previa.
- `src/css/preview.css`: insignia flotante "Vista previa del tema" (solo preview, no se entrega al cliente).

## Reconstruir el preview

```bash
cd docs-preview
npm install
npm run build
```

La app Next sirve `docs-preview/build` en `/docs` mediante `src/app/docs/[[...slug]]/route.ts`. No hace falta reiniciar `next dev` después de reconstruir Docusaurus: la ruta lee los archivos en cada request.
