// Rating and review count as shown on the Google Business Profile.
// This is the profile total, not the number of reviews quoted above.
// Update `count` and `asOf` together whenever you check the profile.
export const googleRating = { rating: 5.0, count: 53, asOf: '2026-12-26' };
export const googleRatingText = `${googleRating.rating.toFixed(1)} from ${googleRating.count} Google reviews`;
