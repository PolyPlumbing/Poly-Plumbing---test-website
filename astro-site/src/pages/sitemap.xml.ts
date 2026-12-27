import type { APIRoute } from 'astro';
import { site } from '@data/site';
import { services } from '@data/services';
import { cities } from '@data/cities';
import { projects } from '@data/projects';
import { articles } from '@data/blog';

// Services, cities and guides are added on their own. Only guides carry a date,
// because that is the only date we really track.
export const GET: APIRoute = () => {
  const pages: { path: string; date?: string }[] = [
    ...['/', '/services/', '/service-areas/', '/projects/', '/about/', '/reviews/', '/blog/', '/contact/', '/privacy/', '/terms/'].map((path) => ({ path })),
    ...services.map((s) => ({ path: `/services/${s.slug}/` })),
    { path: '/services/tankless-water-heater-installation-lincoln/' },
    ...projects.filter((p) => p.story).map((p) => ({ path: `/projects/${p.id}/` })),
    ...cities.map((c) => ({ path: `/service-areas/${c.slug}/` })),
    ...articles.map((a) => ({ path: `/blog/${a.slug}/`, date: a.updated ?? a.published })),
  ];
  const urls = pages.map((p) => `  <url><loc>${site.domain}${p.path}</loc>${p.date ? `<lastmod>${p.date}</lastmod>` : ''}</url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
