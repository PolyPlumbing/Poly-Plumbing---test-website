// ─────────────────────────────────────────────────────────────
// CENTRALIZED LOCAL-SEO LINK MAP for the homepage Service-Area and
// "Popular Services by Area" sections.
//
// HOW THIS WORKS
//  • `href`       → a REAL, live page today. Never a 404.
//  • `futureHref` → the planned dedicated city/service-combo URL.
//                   When that page is built, swap `href = futureHref`.
//
// Cities without a live landing page have `href: null`. They still
// render (identically styled) but as NON-links with a "Serving Area"
// badge — so we look established everywhere we work, with zero 404s.
//
// TO LAUNCH A CITY PAGE: publish it in cities.ts (published:true),
// then set this city's `href` to '/service-areas/<slug>/'.
// TO LAUNCH A CITY+SERVICE COMBO PAGE: build it at `futureHref`,
// then set that popular link's `href = futureHref`.
// ─────────────────────────────────────────────────────────────

export interface AreaCity {
  name: string;
  href: string | null; // live page today, or null = render as non-link "Serving Area" chip
  futureHref: string; // planned dedicated city URL (repoint target)
}

// Order roughly by proximity / priority. 4 live, 6 served-but-unbuilt.
export const areaCities: AreaCity[] = [
  { name: 'Sacramento', href: '/service-areas/sacramento/', futureHref: '/service-areas/sacramento-plumber/' },
  { name: 'Roseville', href: '/service-areas/roseville/', futureHref: '/service-areas/roseville-plumber/' },
  { name: 'Rocklin', href: '/service-areas/rocklin/', futureHref: '/service-areas/rocklin-plumber/' },
  { name: 'Folsom', href: '/service-areas/folsom/', futureHref: '/service-areas/folsom-plumber/' },
  { name: 'Lincoln', href: '/service-areas/lincoln/', futureHref: '/service-areas/lincoln-plumber/' },
  { name: 'Granite Bay', href: null, futureHref: '/service-areas/granite-bay-plumber/' },
  { name: 'Elk Grove', href: null, futureHref: '/service-areas/elk-grove-plumber/' },
  { name: 'Auburn', href: null, futureHref: '/service-areas/auburn-plumber/' },
  { name: 'Citrus Heights', href: null, futureHref: '/service-areas/citrus-heights-plumber/' },
  { name: 'Fair Oaks', href: null, futureHref: '/service-areas/fair-oaks-plumber/' },
];

export interface PopularLink {
  label: string;
  href: string; // REAL live page today (no 404s)
  futureHref: string; // planned dedicated combo URL (repoint target)
}

// Each `href` resolves to a published service page or city page that
// exists right now. `futureHref` is the SEO-ideal combo URL to build.
export const popularServiceLinks: PopularLink[] = [
  { label: 'Plumber in Sacramento', href: '/service-areas/sacramento/', futureHref: '/service-areas/sacramento-plumber/' },
  { label: 'Plumber in Roseville', href: '/service-areas/roseville/', futureHref: '/service-areas/roseville-plumber/' },
  { label: 'Plumber in Rocklin', href: '/service-areas/rocklin/', futureHref: '/service-areas/rocklin-plumber/' },
  { label: 'Plumber in Lincoln', href: '/service-areas/lincoln/', futureHref: '/service-areas/lincoln-plumber/' },
  { label: 'Tankless Water Heater Installation in Lincoln', href: '/services/tankless-water-heater-installation-lincoln/', futureHref: '/services/tankless-water-heater-installation-lincoln/' },
  { label: 'Water Heater Replacement in Sacramento', href: '/services/water-heater-installation/', futureHref: '/services/water-heater-replacement-sacramento/' },
  { label: 'Whole-Home Repipe in Roseville', href: '/services/repiping/', futureHref: '/services/whole-home-repipe-roseville/' },
  { label: 'Emergency Plumber in Sacramento', href: '/services/emergency-plumbing/', futureHref: '/services/emergency-plumber-sacramento/' },
  { label: 'Bathroom Remodel Plumbing in Rocklin', href: '/service-areas/rocklin/', futureHref: '/services/bathroom-remodel-plumbing-rocklin/' },
  { label: 'Drain Cleaning in Elk Grove', href: '/services/drain-cleaning/', futureHref: '/services/drain-cleaning-elk-grove/' },
  { label: 'Water Line Repair in Folsom', href: '/service-areas/folsom/', futureHref: '/services/water-line-repair-folsom/' },
  { label: 'Commercial Plumbing in Sacramento', href: '/service-areas/sacramento/', futureHref: '/services/commercial-plumbing-sacramento/' },
];

// ─────────────────────────────────────────────────────────────
// Bespoke service-in-city landing pages — one-off premium pages that
// live OUTSIDE the data-driven services.ts (their own .astro file).
// Listed here so the nav, the /services index, and the parent service
// page can all link to them. Add a row when a new combo page is built.
// ─────────────────────────────────────────────────────────────
export interface ServiceComboPage {
  serviceSlug: string; // parent service slug — used to cross-link on that service page
  navLabel: string;    // short label for nav + cards
  title: string;       // fuller card/list title
  desc: string;        // card description
  href: string;        // live page (must exist)
}

export const serviceComboPages: ServiceComboPage[] = [
  {
    serviceSlug: 'tankless-water-heaters',
    navLabel: 'Tankless Install — Lincoln',
    title: 'Tankless Water Heater Installation in Lincoln',
    desc: 'Licensed Navien tankless installation and tank-to-tankless conversions for Lincoln, CA homeowners.',
    href: '/services/tankless-water-heater-installation-lincoln/',
  },
];
