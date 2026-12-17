// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Colfact API',
  tagline: 'Documentación del Web Service de facturación electrónica de Colfact',
  url: 'https://www.conexusit.com',
  baseUrl: '/docs/',
  trailingSlash: false,
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },
  onBrokenLinks: 'warn',
  onBrokenAnchors: 'ignore',
  favicon: 'img/favicon.ico',
  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'robots',
        content: 'noindex, nofollow',
      },
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          breadcrumbs: true,
          showLastUpdateTime: false,
        },
        blog: false,
        pages: false,
        theme: {
          customCss: [require.resolve('../docs-theme/custom.css'), require.resolve('./src/css/preview.css')],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'Colfact API',
        logo: {
          alt: 'Colfact',
          src: 'img/colfact-logo.png',
        },
        items: [
          {
            to: '/',
            label: 'Documentación',
            position: 'left',
            activeBaseRegex: '/docs/?$',
          },
          {
            href: 'https://micro.conexusit.com/corp/demo/api/swagger/index.html',
            label: 'Swagger Demo',
            position: 'right',
          },
          {
            to: '/soporte',
            label: 'Soporte',
            position: 'right',
          },
          {
            href: '/contact',
            label: 'Solicitar sandbox',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Colfact © ${new Date().getFullYear()}, plataforma de Conexus IT SAS. Documentación construida con Docusaurus.`,
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
    }),
}

module.exports = config
