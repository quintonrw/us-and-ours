import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output to /dist, served by Cloudflare (see wrangler.jsonc).
export default defineConfig({
  site: 'https://usandours.ca',
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Writes /sitemap-index.xml + /sitemap-0.xml for Google Search Console.
  integrations: [sitemap()],
});
