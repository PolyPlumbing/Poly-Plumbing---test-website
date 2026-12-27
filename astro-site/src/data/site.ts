// ─────────────────────────────────────────────────────────────
// Single source of truth for NAP + business facts.
// Confirmed data only. Update here → propagates everywhere.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'Poly Plumbing Inc.',
  shortName: 'Poly Plumbing',
  domain: 'https://polyplumbing.com', // canonical production host (non-www) — single source of truth
  businessId: 'https://polyplumbing.com/#business',

  phoneDisplay: '(916) 849-9181',
  phoneHref: 'tel:+19168499181',
  email: 'max@polyplumbing.com',

  address: {
    street: '1100 Melody Lane Suite 1030',
    city: 'Roseville',
    region: 'CA',
    postalCode: '95678',
    country: 'US',
  },

  // Matches the pin on the Google Business Profile (checked 2026-12-26).
  geo: {
    latitude: 38.72529,
    longitude: -121.29163,
  },

  regularHours: 'Monday to Saturday, 7am to 7pm',
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '07:00', closes: '19:00' },
  ],

  cslb: '1145700',
  foundingDate: '2025',
  metro: 'Greater Sacramento Area',
  priceRange: '$$', // general affordability band (schema.org convention; not a quoted price)

  // Owner/founder entity (real first name from reviews + max@). Emitted in schema.
  // TODO: add full last name and a LinkedIn URL (push the URL into `sameAs` below).
  founder: { name: 'Max', jobTitle: 'Owner' },

  // Google Business Profile (CID-based canonical link — stable)
  googleReviewUrl: 'https://www.google.com/maps?cid=8478472646546790731',

  // sameAs = authoritative profiles that confirm this is the same business entity.
  // Only REAL, verified URLs belong here (never invent). Add each as it goes live:
  //   TODO: Yelp business page URL
  //   TODO: Facebook page URL
  //   TODO: Instagram profile URL
  //   TODO: Nextdoor business page URL
  //   TODO: BBB profile URL
  //   TODO: CSLB license-lookup URL (https://www.cslb.ca.gov/ ... license #1145700)
  sameAs: ['https://www.google.com/maps?cid=8478472646546790731'] as string[],

  // Shown when a page without its own photo is shared. (og-default.jpg is not used:
  // its lettering still offers drain cleaning and 24/7 service.)
  shareImage: '/images/hero-van.jpg',
} as const;

export type Site = typeof site;
