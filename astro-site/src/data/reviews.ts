// ─────────────────────────────────────────────────────────────
// Real Google reviews (verbatim). Add a new entry to publish more.
// Source: Google Business Profile (see site.googleReviewUrl).
// Only add REAL reviews here — these power on-page content + schema.
// ─────────────────────────────────────────────────────────────
export interface Review {
  author: string;
  rating: number; // 1–5
  date: string; // ISO date (approx. from the Google "x ago" timestamp)
  text: string; // full verbatim review text (used on /reviews)
  excerpt?: string; // short verbatim chunk for compact cards (homepage). Falls back to text.
  service?: string;
  location?: string;
  // TODO: drop this reviewer's REAL job photos here (paths under /images/reviews/…)
  // to render a thumbnail strip on the review card. Only use photos that actually
  // belong to this customer's job — never generic/stock images.
  photos?: string[];
}

export const reviews: Review[] = [
  {
    author: 'Timothy Kulaksyz',
    rating: 5,
    date: '2026-06-09',
    service: 'Bathroom Remodel Plumbing',
    location: 'Roseville, CA',
    text:
      'POLY PLUMBING!! We recently had our bathroom remodeled in Roseville, and I couldn’t be happier with the experience. From start to finish, Max was professional, courteous, and incredibly organized. What impressed me most was how clean they kept the work area throughout the project. They took great care to protect our home, cleaned up at the end of each day, and kept everything neat and orderly. The quality of the workmanship was excellent, and their attention to detail really shows in the finished product. Do not hesitate giving them a call, they will not disappoint!',
    excerpt:
      'From start to finish, Max was professional, courteous, and incredibly organized. What impressed me most was how clean they kept the work area throughout the project.',
  },
  {
    author: 'David',
    rating: 5,
    date: '2026-06-09',
    service: 'Tankless Water Heater Replacement',
    location: 'Lincoln, CA',
    text:
      'Poly Plumbing recently replaced my old tankless water heater in Lincoln, CA and did an amazing job. The original unit had failed and needed to be relocated and replumbed. They installed a new Navien tankless water heater, rerouted the water and gas lines, and left everything looking clean and professional. Their knowledge, attention to detail, and communication were excellent. If you need tankless water heater replacement, water heater installation, or a trustworthy plumber in Lincoln, I highly recommend Poly Plumbing. Great experience from start to finish.',
    excerpt:
      'They installed a new Navien tankless water heater, rerouted the water and gas lines, and left everything looking clean and professional. Their knowledge, attention to detail, and communication were excellent.',
  },
  {
    author: 'Eli Dancev',
    rating: 5,
    date: '2026-06-07',
    service: 'Faucet Replacement',
    location: 'Sacramento Area',
    text:
      'Max with Poly Plumbing came out and replaced our faucet. He was able to get everything done in 30 minutes. Reasonably priced and everything was done professionally. I would recommend him to everyone!',
  },
];

// Rating and review count as shown on the Google Business Profile.
// This is the profile total, not the number of reviews quoted above.
// Update `count` and `asOf` together whenever you check the profile.
export const googleRating = { rating: 5.0, count: 53, asOf: '2026-12-26' };
export const googleRatingText = `${googleRating.rating.toFixed(1)} from ${googleRating.count} Google reviews`;
