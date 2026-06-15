import type { APIRoute } from 'astro';
import { site } from '@data/site';
import { publishedServices } from '@data/services';
import { publishedCities } from '@data/cities';
import { articles } from '@data/blog';

// Auto-includes new pages the moment a service/city is set published:true.
export const GET: APIRoute = () => {
  const base = site.domain;
  const paths = [
    '/',
    '/services/',
    '/service-areas/',
    '/projects/',
    '/about/',
    '/reviews/',
    '/blog/',
    '/contact/',
    '/privacy/',
    '/terms/',
    ...publishedServices.map((s) => `/services/${s.slug}/`),
    '/service-areas/lincoln/', // bespoke Lincoln service-area page (not in publishedCities)
    '/services/tankless-water-heater-installation-lincoln/', // bespoke service-in-city landing page

    ...publishedCities.map((c) => `/service-areas/${c.slug}/`),
    ...articles.map((a) => `/blog/${a.slug}/`),
  ];
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n') +
    `\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
