# Poly Plumbing — Astro SEO Site

Data-driven local-SEO architecture. Two templates generate every service and
city page from data files. **Adding pages later requires no new code.**

## Run

```bash
cd astro-site
npm install
npm run dev      # http://localhost:4321
npm run build    # static output → ./dist
npm run preview  # preview the build
```

## How it generates pages

| Template | Data source | Output |
|----------|-------------|--------|
| `src/pages/services/[service].astro` | `src/data/services.ts`  | `/services/<slug>/` |
| `src/pages/service-areas/[city].astro` | `src/data/cities.ts`  | `/service-areas/<slug>/` |
| `src/pages/projects/[project].astro` | `src/data/projects.ts` (jobs with a `story`) | `/projects/<id>/` |
| `src/pages/sitemap.xml.ts` | all | `/sitemap.xml` (auto) |

## Add a finished job
1. Put the photos in `public/images/work/`, named like `rocklin-repipe-before.jpeg`.
2. Run `npm run photos` **before committing**. It removes location data and makes
   the small copies phones load. (It also runs before every build.) Crop out house
   numbers and license plates yourself.
3. Add an entry at the top of `src/data/projects.ts`. With a `story` the job gets its
   own page. The projects page, city page, service page, sitemap and `llms.txt`
   pick it up on their own.

## Add a service page
Every service is listed on `/services/` from `src/data/serviceList.ts` (it matches
the Google Business Profile). To give one its own page, copy an entry in
`src/data/services.ts`, write it for that service, and point the `href` in
`serviceList.ts` at it. Set `small: true` for everyday work. Give a service a page
only when there are real photos and enough to say.

## Add an area, or a page for one
1. Add the name in `src/data/areas.ts`. It is now listed everywhere, without a link.
2. When there is a real job or review there, copy an entry in `src/data/cities.ts`
   and rewrite all of it for that city: permits, sewer agency, typical problems, the
   job. The link, page, sitemap and schema follow on their own. Near-identical city
   pages can hurt the whole site in Google.

## Single source of truth
`src/data/site.ts` holds NAP, phone, CSLB #, hours, domain → change once,
propagates to every page + all schema.

## Schema
`src/lib/schema.ts` builds JSON-LD. Every page references one business `@id`
(`/#business`) so Google sees a single entity. Service pages add `Service`,
all pages add `BreadcrumbList`, and pages with FAQs add `FAQPage`.
