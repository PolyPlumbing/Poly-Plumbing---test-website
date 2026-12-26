// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';

// Canonical production host: https://polyplumbing.com (non-www).
// Drives canonical URLs, sitemap, Open Graph, and schema. Redirect www → apex at the host (Vercel).
export default defineConfig({
  site: 'https://polyplumbing.com',
  trailingSlash: 'always',
  build: { format: 'directory' }, // emits /services/x/index.html → clean trailing-slash URLs

  // Hybrid: every page is prerendered to static HTML (SEO/routes unchanged); only
  // routes that opt out with `export const prerender = false` (the /api/quote
  // endpoint) run as a Vercel serverless function.
  output: 'hybrid',
  adapter: vercel(),

  // Retired pages. Drain cleaning is no longer offered.
  redirects: {
    '/services/drain-cleaning/': { status: 301, destination: '/services/' },
  },
});
