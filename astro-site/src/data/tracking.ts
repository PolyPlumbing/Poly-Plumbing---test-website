// ─────────────────────────────────────────────────────────────
// Call + form tracking. Paste the account IDs here, then rebuild.
// These IDs are public (visible in any page's source), not secrets.
// While ga4Id and googleAdsId are both blank, no tracking code is added.
// ─────────────────────────────────────────────────────────────
export const tracking = {
  // Google Analytics → Admin → Data streams → your stream → Measurement ID
  ga4Id: 'G-3WSY5XY2M2', // e.g. 'G-XXXXXXXXXX'

  // Optional, only for Google Search ads (Local Services Ads don't use these).
  googleAdsId: '', // e.g. 'AW-123456789'
  adsCallConversion: '', // e.g. 'AW-123456789/AbCdEf' — phone link taps
  adsFormConversion: '', // e.g. 'AW-123456789/GhIjKl' — quote form requests
};

const checks: [string, string, RegExp][] = [
  ['ga4Id', tracking.ga4Id, /^G-[A-Z0-9]+$/],
  ['googleAdsId', tracking.googleAdsId, /^AW-\d+$/],
  ['adsCallConversion', tracking.adsCallConversion, /^AW-\d+\/[\w-]+$/],
  ['adsFormConversion', tracking.adsFormConversion, /^AW-\d+\/[\w-]+$/],
];
for (const [name, value, pattern] of checks) {
  if (value && !pattern.test(value)) throw new Error(`tracking.ts: ${name} "${value}" is not in the expected format`);
}
if ((tracking.adsCallConversion || tracking.adsFormConversion) && !tracking.googleAdsId) {
  throw new Error('tracking.ts: set googleAdsId when using an Ads conversion');
}

export const trackingOn = Boolean(tracking.ga4Id || tracking.googleAdsId);
