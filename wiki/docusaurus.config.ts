import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Get frontend URL from environment or use default
// In production builds, this will be set by build-wiki.js
// In development, defaults to localhost
const frontendUrl = process.env.VITE_FRONTEND_URL || process.env.FRONTEND_URL || 'http://localhost:8080';

const config: Config = {
  title: 'Owino Wiki',
  tagline: 'Your guide to debt management and financial freedom',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://owino.app',
  // Set the /<baseUrl>/ pathname under which your site is served
  // In dev: Docusaurus runs on / (root) and is loaded directly in iframe
  // In production: Will be overridden to /wiki/ during build
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'owino',
  projectName: 'owino-wiki',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/', // Serve docs at the root
          sidebarPath: './sidebars.ts',
        },
        blog: false, // Disable blog
        pages: false, // Disable pages (we only need docs)
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: false,
      defaultMode: 'light',
    },
    navbar: {
      title: '', // No title text
      logo: {
        alt: 'Owino Logo',
        src: 'img/logo.png',
        href: undefined, // Logo is not clickable
      },
      items: [
        {
          type: 'html',
          position: 'left',
          value: `<a href="${frontendUrl}/wiki/" target="_top" class="wiki-link">Wiki</a>`,
        },
        {
          href: frontendUrl,
          label: 'Back to App',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Getting Started',
              to: '/',
            },
          ],
        },
        {
          title: 'Owino',
          items: [
            {
              label: 'Home',
              href: frontendUrl,
            },
            {
              label: 'Features',
              href: `${frontendUrl}/features`,
            },
            {
              label: 'Pricing',
              href: `${frontendUrl}/pricing`,
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Owino. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

