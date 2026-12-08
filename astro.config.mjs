import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://2027jichanglp.mom',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/go/'),
      serialize(item) {
        item.lastmod = '2026-12-08T00:00:00+08:00';
        return item;
      },
    }),
  ],
});
