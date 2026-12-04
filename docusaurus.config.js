// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const ACF_CORE_ENG_HANDBOOK = 'https://focusconsulting.github.io/core-eng-handbook/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Focus Handbook',
  tagline: 'How we work, what we offer, and what we expect of each other.',
  favicon: 'img/favicon.png',

  future: {v4: true, faster: true},

  url: 'https://focusconsulting.github.io',
  baseUrl: '/focus-handbook/',
  organizationName: 'focusconsulting',
  projectName: 'focus-handbook',
  trailingSlash: undefined,

  onBrokenLinks: 'throw',
  markdown: {
    // Plain .md files are parsed as CommonMark, so policy text with < or { won't break the build.
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },

  i18n: {defaultLocale: 'en', locales: ['en']},

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&family=Inter:wght@400;500;600;700&display=swap',
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // Pages live in /pages and keep their old URLs (/focus-handbook/pages/...).
          path: 'pages',
          routeBasePath: 'pages',
          sidebarPath: './sidebars.js',
          showLastUpdateTime: true,
          breadcrumbs: true,
          // Keep '1-award-bd-handoff' as-is so old phase URLs still work.
          numberPrefixParser: false,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/pages/delivery-operations/subcontract-compliance', to: '/pages/delivery-operations/subcontract-ops/compliance'},
          {from: '/pages/invoicing', to: '/pages/work-schedule'},
        ],
      },
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsDir: 'pages',
        docsRouteBasePath: 'pages',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcutHint: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
      tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
      navbar: {
        title: 'Handbook',
        logo: {alt: 'Focus', src: 'img/logo.svg', width: 28, height: 28},
        items: [
          {type: 'docSidebar', sidebarId: 'handbook', position: 'left', label: 'Company handbook'},
          {type: 'docSidebar', sidebarId: 'delivery', position: 'left', label: 'Delivery practices'},
          {
            type: 'dropdown',
            label: 'Other handbooks',
            position: 'left',
            items: [
              {label: 'ACF CORE engineering handbook', href: ACF_CORE_ENG_HANDBOOK},
              {label: 'All Focus handbooks', to: '/'},
            ],
          },
          {type: 'search', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Start here',
            items: [
              {label: 'Welcome to Focus', to: '/pages/welcome'},
              {label: 'Onboarding', to: '/pages/onboarding/'},
              {label: 'Benefits', to: '/pages/benefits'},
              {label: 'Time off', to: '/pages/time-off'},
            ],
          },
          {
            title: 'Handbooks',
            items: [
              {label: 'Company handbook', to: '/pages/welcome'},
              {label: 'Delivery practices', to: '/pages/delivery-operations/'},
              {label: 'ACF CORE engineering handbook', href: ACF_CORE_ENG_HANDBOOK},
            ],
          },
          {
            title: 'Questions',
            items: [
              {label: 'Handbook questions: phedra.arthur@focusconsulting.io', href: 'mailto:phedra.arthur@focusconsulting.io'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Focus Consulting. For Focus employees and contractors.`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.vsDark},
    }),
};

export default config;
