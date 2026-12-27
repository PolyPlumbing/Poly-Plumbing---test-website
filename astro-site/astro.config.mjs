// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import vercel from '@astrojs/vercel/serverless';

// Must match "engines.node" in package.json and be a version Vercel still supports:
// https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
const FUNCTION_RUNTIME = 'nodejs24.x';

// This adapter version only knows Node 18 and 20, which Vercel no longer accepts, and
// falls back to 18 on anything newer. Correct the runtime it writes after each build.
// Remove this once the site moves to a newer Astro and @astrojs/vercel.
function vercelWithCurrentNode() {
  const adapter = vercel();
  const buildDone = adapter.hooks['astro:build:done'];
  adapter.hooks['astro:build:done'] = async (options) => {
    await buildDone?.(options);
    const functions = new URL('./.vercel/output/functions/', import.meta.url);
    for (const name of await readdir(functions)) {
      const file = new URL(`${name}/.vc-config.json`, functions);
      const config = JSON.parse(await readFile(file, 'utf8'));
      if (!config.runtime?.startsWith('nodejs')) continue;
      await writeFile(file, JSON.stringify({ ...config, runtime: FUNCTION_RUNTIME }));
    }
  };
  return adapter;
}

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
  adapter: vercelWithCurrentNode(),

  // Retired pages. Drain cleaning is no longer offered.
  redirects: {
    '/services/drain-cleaning/': { status: 301, destination: '/services/' },
  },
});
