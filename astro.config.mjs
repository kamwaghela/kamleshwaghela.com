// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Custom domain: public/CNAME holds kamleshwaghela.com.
export default defineConfig({
  site: 'https://kamleshwaghela.com',
  integrations: [sitemap()],
});
