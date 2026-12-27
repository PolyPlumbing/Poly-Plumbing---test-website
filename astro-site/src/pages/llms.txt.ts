import type { APIRoute } from 'astro';
import { site } from '@data/site';
import { googleRatingText } from '@data/reviews';
import { services } from '@data/services';
import { cities } from '@data/cities';
import { areas } from '@data/areas';
import { serviceGroups } from '@data/serviceList';
import { projects, jobPage } from '@data/projects';
import { articles } from '@data/blog';

// A plain summary of the business for AI assistants, built from the same data
// as the pages so the two can't disagree. Google says it doesn't use this file;
// other tools may.
export const GET: APIRoute = () => {
  const link = (name: string, path: string, note?: string) => `- [${name}](${site.domain}${path})${note ? `: ${note}` : ''}`;
  const text = `# ${site.name}

> Licensed plumbing contractor in Roseville, California. Bathroom and kitchen remodel plumbing, whole-home repiping, water heaters, sewer and water line replacement, and new construction plumbing in Greater Sacramento.

## Facts
- License: California C-36 plumbing contractor, CSLB #${site.cslb}. Insured.
- Office: ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}
- Phone: ${site.phoneDisplay}
- Email: ${site.email}
- Hours: ${site.regularHours}
- Google rating: ${googleRatingText}
- Estimates: free, written, no obligation
- Warranty: one year on workmanship
- Payment: cards, checks, cash and Zelle. Financing is available on larger projects.
- Not offered: drain clearing or drain cleaning
- Not related to polybutylene ("poly") pipe. The company installs copper and PEX.

## Services
${services.map((s) => link(s.name, `/services/${s.slug}/`, s.short)).join('\n')}

## Every service offered
${serviceGroups.map((g) => `- ${g.name}: ${g.items.map((i) => i.name).join('; ')}`).join('\n')}

## Service areas
${cities.map((c) => link(`${c.name}, CA`, `/service-areas/${c.slug}/`)).join('\n')}
- Also: ${areas.filter((a) => !a.href).map((a) => a.name).join(', ')}

## Finished jobs
${projects.filter(jobPage).map((p) => link(`${p.title}, ${p.city}, CA`, jobPage(p)!, p.text)).join('\n')}

## Guides
${articles.map((a) => link(a.title, `/blog/${a.slug}/`, a.answer)).join('\n')}

## More
${[link('Projects', '/projects/'), link('Reviews', '/reviews/'), link('About', '/about/'), link('Contact and free estimate', '/contact/')].join('\n')}

Prices are given per job after a free estimate, so please don't quote prices for this company.
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
