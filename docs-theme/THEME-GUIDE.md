# Tema visual para `doc.conexusit.com`

Capa de estilos **CSS-only** (sin tocar contenido ni componentes React) para vestir el sitio Docusaurus de Colfact con la estética de la landing de Conexus IT.

- Probado con **Docusaurus v3.9.2** (Infima + `@docusaurus/preset-classic`).
- Incluye **modo claro y oscuro**.
- Incluye **fuentes self-hosted** (Google Sans Flex y Stack Sans Headline, woff2).
- El logo Colfact va embebido en el CSS, así que se aplica aunque no se edite `docusaurus.config.js`.

## Archivos

| Archivo | Uso |
|---|---|
| `custom.css` | Versión recomendada. Usa `fonts/` como carpeta hermana. |
| `fonts/` | Fuentes woff2 (Google Sans Flex y Stack Sans Headline, latin + latin-ext). |
| `custom.single-file.css` | Alternativa todo-en-uno: mismas reglas con fuentes y logo embebidos en base64. No requiere carpetas adicionales. |
| `docusaurus-config.snippet.js` | Ajustes **opcionales** de configuración (logo por config, banner, footer, etc.). |

## Instalación (5 minutos)

### Opción A — carpeta `fonts/` (recomendada)

1. Copia la carpeta `docs-theme/` dentro de tu proyecto, por ejemplo en `src/css/colfact-theme/`.
2. En tu `src/css/custom.css` actual agrega al inicio:

   ```css
   @import './colfact-theme/custom.css';
   ```

   (Si prefieres reemplazar tu `custom.css`, copia `custom.css` a `src/css/custom.css` y `fonts/` a `src/css/fonts/`.)

3. Verifica que tu `docusaurus.config.js` tenga cargado el CSS personalizado:

   ```js
   theme: {
     customCss: require.resolve('./src/css/custom.css'),
   }
   ```

4. Ejecuta `npm run build` o `npm run start` y revisa el sitio.

### Opción B — un solo archivo

1. Copia `custom.single-file.css` como `src/css/colfact-theme.css`.
2. Impórtalo desde tu `src/css/custom.css` (`@import './colfact-theme.css';`) o úsalo directamente como `customCss`.
3. No necesitas copiar la carpeta `fonts/`.

> El archivo pesa ~250 KB porque lleva fuentes y logo en base64; la Opción A es más liviana y cacheable.

## Qué incluye el tema

- Paleta de la landing: `#2f71ff`, `#002880`, `#1ae7e2`, navy `#040a1a`, fondos `#f6f9ff` (claro) y `#0a1226` / `#040a1a` (oscuro) con glows cyan/azul.
- Navbar flotante en píldora, logo Colfact, links tipo pill y último link de la derecha (Solicitar sandbox) como botón primario.
- Sidebar en tarjeta redondeada, links con estado activo suave, categorías colapsables.
- Contenido en tarjeta con bordes 26px, H1/H2 con tipografía Stack Sans Headline y acento degradado azul→cyan.
- TOC derecha en tarjeta ("En esta página").
- Bloques de código estilo navy oscuro, inline code tipo chip, tablas redondeadas y admonitions estilizadas (`info`, `tip`, `note`, `warning`, `danger`).
- Paginación anterior/siguiente en tarjetas con hover.
- Footer degradado navy.
- Toggle de modo oscuro visible en escritorio y móvil.
- Respeta el atributo `data-theme` de Docusaurus (`html[data-theme='dark']`).

## Notas de compatibilidad

- Todos los selectores usan variables de Infima (`--ifm-*`, `--c-*`) y clases estables de Docusaurus/Infima (`.navbar__*`, `.menu__link`, `.theme-doc-markdown`, `.theme-code-block`, `.theme-admonition`, `.theme-doc-toc-desktop`, `.pagination-nav__link`, `.theme-layout-footer`). Se evitan selectores de hash específicos salvo prefijos estables de theme-classic (`[class*='colorModeToggle']`, `[class*='announcementBar']`).
- Si actualizan Docusaurus de versión mayor (v4), revisar primero: navbar, sidebar y tarjetas de contenido con el checklist de abajo.
- El CSS estiliza el último link de la derecha del navbar como botón. Si cambian el orden de los links del navbar, ajustar esa regla (`.navbar__items--right a.navbar__link:last-of-type`).
- Si prefieren usar el logo desde `docusaurus.config.js` en vez del embebido, eliminen el bloque `.navbar__logo` del CSS.

## Checklist de QA

- [ ] Desktop 1440px y 1000px: navbar, sidebar, contenido y TOC sin desbordes horizontales.
- [ ] Móvil 390px: menú hamburguesa, drawer lateral, botón "En esta página", tablas con scroll/wrap.
- [ ] Modo oscuro y claro (toggle en navbar) en inicio, página con código, tabla y admonitions.
- [ ] Búsqueda / enlaces externos (Swagger Demo, Soporte, Solicitar sandbox) funcionando.
- [ ] Fuentes cargan desde `assets/fonts` (Network → woff2 200).
- [ ] Página con bloque de código largo y página con tabla ancha sin overflow.
