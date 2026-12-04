import fs from 'fs';
import path from 'path';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Options as ClientRedirectsOptions} from '@docusaurus/plugin-client-redirects';
import type {Config, Plugin} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Tiny local plugin: lists the files present in static/video at build time and
 * exposes them as global data. <DepositVideo> reads it, so a missing video
 * renders a text fallback instead of a broken player, and the build never
 * depends on the video files existing.
 */
function staticVideosPlugin(): Plugin {
  return {
    name: 'damm-static-videos',
    async contentLoaded({actions}) {
      const dir = path.join(__dirname, 'static', 'video');
      let files: string[] = [];
      try {
        files = fs.readdirSync(dir).filter((f) => !f.startsWith('.'));
      } catch {
        files = [];
      }
      actions.setGlobalData({files});
    },
  };
}

/** Obsidian code theme: near-black panel, off-white ink, lime accents. */
const obsidianPrism = {
  plain: {color: '#E4E6DF', backgroundColor: '#0A0B0A'},
  styles: [
    {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: '#6B6F68', fontStyle: 'italic' as const}},
    {types: ['punctuation', 'operator'], style: {color: '#8B8B93'}},
    {types: ['string', 'char', 'attr-value', 'template-string'], style: {color: '#BEF264'}},
    {types: ['number', 'boolean', 'constant'], style: {color: '#D9F99D'}},
    {types: ['keyword', 'selector', 'important', 'atrule'], style: {color: '#84CC16'}},
    {types: ['function', 'class-name'], style: {color: '#F2F3EE'}},
    {types: ['property', 'tag', 'attr-name', 'variable', 'parameter'], style: {color: '#C8CBC2'}},
    {types: ['builtin', 'symbol'], style: {color: '#A3E635'}},
  ],
};

const config: Config = {
  title: 'DAMM Capital Docs',
  tagline: 'Quantitative DeFi technology provider.',
  favicon: 'img/favicon.ico',

  url: 'https://docs.dammcap.finance',
  baseUrl: '/',

  organizationName: 'DAMM-Cap',
  projectName: 'DAMM-Documentation',
  deploymentBranch: 'main',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  trailingSlash: false,

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],
  plugins: [
    staticVideosPlugin,
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/funds', to: '/strategies'},
          {from: '/funds/dammstable-arbitrum', to: '/strategies/dammstable-arbitrum'},
          {from: '/funds/dammeth', to: '/strategies/dammeth'},
          {from: '/funds/dammbtc', to: '/strategies/dammbtc'},
          {from: '/funds-architecture', to: '/strategy-vault-software'},
          {
            from: '/funds-architecture/lagoon-deposit-module',
            to: '/strategy-vault-software/lagoon-deposit-module',
          },
          {
            from: '/funds-architecture/zodiac-roles-module',
            to: '/strategy-vault-software/zodiac-roles-module',
          },
          {
            from: '/funds-architecture/modular-capabilities',
            to: '/strategy-vault-software/modular-capabilities',
          },
          {
            from: '/funds-architecture/cross-chain-deployment',
            to: '/strategy-vault-software/cross-chain-deployment',
          },
          {
            from: '/funds-architecture/permission-helpers',
            to: '/strategy-vault-software/permission-helpers',
          },
        ],
      } satisfies ClientRedirectsOptions,
    ],
  ],

  // Newsreader italic is used only for math and formula annotations.
  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@1,6..72,300;1,6..72,400&display=swap',
      type: 'text/css',
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  themeConfig: {
    image: 'img/damm-social-card.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    mermaid: {
      theme: {light: 'base', dark: 'base'},
      options: {
        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
        fontSize: 13,
        flowchart: {curve: 'basis', padding: 14, nodeSpacing: 40, rankSpacing: 56},
      },
    },
    navbar: {
      title: '',
      logo: {
        alt: 'DAMM Capital',
        src: 'img/damm-lockup-light.svg',
        srcDark: 'img/damm-lockup-dark.svg',
        height: 30,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Docs',
        },
        {to: '/strategies', label: 'Strategies', position: 'left'},
        {to: '/integrations', label: 'API', position: 'left'},
        {
          href: 'https://dammcap.finance/research',
          label: 'Research',
          position: 'right',
        },
        {
          href: 'https://github.com/DAMM-Cap',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Strategies',
          items: [
            {label: 'DAMMstable', to: '/strategies/dammstable-arbitrum'},
            {label: 'DAMMeth', to: '/strategies/dammeth'},
            {label: 'DAMMbtc', to: '/strategies/dammbtc'},
          ],
        },
        {
          title: 'DAMM',
          items: [
            {label: 'Website', href: 'https://dammcap.finance'},
            {label: 'Research', href: 'https://dammcap.finance/research'},
            {label: 'Security', to: '/security'},
            {label: 'Contact', href: 'mailto:team@dammcap.finance'},
          ],
        },
        {
          title: 'Social',
          items: [
            {label: 'X', href: 'https://x.com/DAMM_Capital'},
            {label: 'LinkedIn', href: 'https://www.linkedin.com/company/damm-capital/'},
            {label: 'GitHub', href: 'https://github.com/DAMM-Cap'},
          ],
        },
      ],
      copyright:
        "DAMM Capital provides software and technology services only. It does not hold client assets, provide investment advice or manage investments on behalf of third parties. Use of the software is at the client's sole discretion and risk.",
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: obsidianPrism,
      additionalLanguages: ['bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.ts'),
          // Unpublished. These files stay in the repo but are not compiled
          // into routes or the client bundle.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'deposit/*.{md,mdx}',
            'deposit/**',
            'about-the-team.md',
          ],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
};

export default config;
