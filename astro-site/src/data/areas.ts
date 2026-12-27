// ─────────────────────────────────────────────────────────────
// EVERY AREA WE SERVE, by county. Adding a name here lists it on the homepage,
// on /service-areas/, in the business schema and in llms.txt.
// Matches the service areas on the Google Business Profile (2026-12-27), plus
// Loomis and El Dorado Hills, which the site already named.
// It becomes a link by itself once the city has an entry in cities.ts.
// ─────────────────────────────────────────────────────────────
import { cities } from './cities';

const byCounty: Record<string, string[]> = {
  'Placer County': ['Roseville', 'Rocklin', 'Lincoln', 'Granite Bay', 'Loomis'],
  'Sacramento County': ['Sacramento', 'Antelope', 'Citrus Heights', 'Orangevale', 'Fair Oaks', 'Carmichael', 'Folsom', 'Rancho Cordova', 'Elk Grove'],
  'Yolo County': ['West Sacramento', 'Davis', 'Woodland'],
  'El Dorado County': ['El Dorado Hills'],
};

const withLink = (name: string) => {
  const city = cities.find((c) => c.name === name);
  return { name, href: city && `/service-areas/${city.slug}/` };
};
export const counties = Object.entries(byCounty).map(([county, names]) => ({ county, areas: names.map(withLink) }));
export const areas = counties.flatMap((c) => c.areas);
export const areaNames = areas.map((a) => a.name);
