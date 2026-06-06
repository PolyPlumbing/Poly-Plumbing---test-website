// @ts-check
import { defineConfig } from 'astro/config';

// TODO: confirm final host (www vs non-www). Used for canonical URLs + sitemap.
export default defineConfig({
  site: 'https://polyplumbing.com',
  trailingSlash: 'always',
  build: { format: 'directory' }, // emits /services/x/index.html → clean trailing-slash URLs
});
