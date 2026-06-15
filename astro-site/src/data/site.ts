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

  // Business location for LocalBusiness `geo`. ⚠️ APPROXIMATE for Roseville 95678 —
  // VERIFY and replace with the EXACT pin from your Google Business Profile so the
  // schema coordinates match GBP (right-click your pin in Google Maps → coordinates).
  geo: {
    latitude: 38.7521,
    longitude: -121.288,
  },

  hours: 'Mon–Sat 7am–7pm · Emergency service 24/7',
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '07:00', closes: '19:00' },
  ],

  cslb: '1145700',
  foundingDate: '2025',
  metro: 'Greater Sacramento Area',

  // Google Business Profile (CID-based canonical link — stable)
  googleReviewUrl: 'https://www.google.com/maps?cid=8478472646546790731',

  sameAs: ['https://www.google.com/maps?cid=8478472646546790731'] as string[],

  ogImage: '/images/og-default.jpg', // TODO: add a 1200x630 OG image to public/images/
} as const;

export type Site = typeof site;
