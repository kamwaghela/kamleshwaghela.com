// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// When the custom domain is live, change `site` to 'https://kamleshwaghela.com'
// and add public/CNAME containing kamleshwaghela.com.
export default defineConfig({
  site: 'https://kamwaghela.github.io',
  integrations: [sitemap()],
});
