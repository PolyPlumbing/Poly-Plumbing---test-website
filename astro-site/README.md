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
| `src/pages/services/[service].astro` | `src/data/services.ts` (published) | `/services/<slug>/` |
| `src/pages/service-areas/[city].astro` | `src/data/cities.ts` (published) | `/service-areas/<slug>/` |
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

## Add a NEW service (no rebuild of the system)
1. Open `src/data/services.ts`, fill an object's content fields.
2. Set `published: true`.
3. Done — its page, nav entry, footer link, sitemap entry, and internal links
   all generate automatically.

## Add a NEW city
Same flow in `src/data/cities.ts`. Keep `intro`, `neighborhoods`, `zips`, and
`faqs` **unique per city** (avoids thin "doorway" pages).

## Single source of truth
`src/data/site.ts` holds NAP, phone, CSLB #, hours, domain → change once,
propagates to every page + all schema.

## Schema
`src/lib/schema.ts` builds JSON-LD. Every page references one business `@id`
(`/#business`) so Google sees a single entity. Service pages add `Service`,
all pages add `BreadcrumbList`, and pages with FAQs add `FAQPage`.

## Outstanding TODOs (need confirmed data)
- Copy a real OG image to `public/images/og-default.jpg` (1200×630).
- Port the rich homepage hero/sections from the current `/index.html`.
- Port the styled quote form into `/contact/`.
- Add `AggregateRating`/`Review` schema only with real Google review data.
- Add `sameAs` (GBP/Yelp/Facebook URLs) in `src/data/site.ts`.
- Confirm www vs non-www host in `astro.config.mjs` + `src/data/site.ts`.
