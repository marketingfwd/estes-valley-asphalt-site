import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { publishBerthoud, siteUrl } from './site.config.mjs';

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.includes('/thank-you/')) return false;
        if (!publishBerthoud && page.includes('/service-area/berthoud-co/')) return false;
        return true;
      },
    }),
  ],
});
