// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';

// TODO: confirm final host (www vs non-www). Used for canonical URLs + sitemap.
export default defineConfig({
  site: 'https://polyplumbing.com',
  trailingSlash: 'always',
  build: { format: 'directory' }, // emits /services/x/index.html → clean trailing-slash URLs

  // Hybrid: every page is prerendered to static HTML (SEO/routes unchanged); only
  // routes that opt out with `export const prerender = false` (the /api/quote
  // endpoint) run as a Vercel serverless function.
  output: 'hybrid',
  adapter: vercel(),
});
