// Ajustes OPCIONALES para docusaurus.config.js.
// No son necesarios para que el CSS funcione: son mejoras si el equipo de docs
// quiere adoptar la configuración de marca además del tema visual.

const config = {
  // 1) Carga del CSS personalizado (normalmente ya existe en el proyecto)
  theme: {
    customCss: require.resolve('./src/css/custom.css'),
  },

  // 2) Idioma español para etiquetas del tema ("En esta página", etc.)
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },

  themeConfig: {
    // 3) Logo real desde configuración (alternativa al logo embebido en CSS)
    navbar: {
      logo: {
        alt: 'Colfact',
        src: 'img/colfact-logo.png', // copiar el logo a static/img/
      },
    },

    // 4) Footer con enlaces a la landing (opcional)
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Enlaces',
          items: [
            { label: 'Inicio', to: '/' },
            { label: 'Documentación', to: '/' },
            { label: 'Soporte', to: '/soporte' },
          ],
        },
      ],
      copyright: `Colfact © ${new Date().getFullYear()}, plataforma de Conexus IT SAS. Documentación construida con Docusaurus.`,
    },
  },

  // 5) Color de barra del navegador en móvil (opcional)
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#040a1a',
      },
    },
  ],
};

module.exports = config;
