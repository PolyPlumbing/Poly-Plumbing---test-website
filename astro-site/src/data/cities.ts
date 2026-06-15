// ─────────────────────────────────────────────────────────────
// CITY / SERVICE-AREA PAGES — data-driven. Each published:true item
// generates /service-areas/<slug>/ from the [city].astro template.
// Keep content UNIQUE per city (real neighborhoods/ZIPs) to avoid
// thin "doorway" pages. To launch a city: fill content + published:true.
// ─────────────────────────────────────────────────────────────
import type { Faq } from './services';

export interface City {
  slug: string;
  name: string;          // "Roseville"
  published: boolean;
  isHQ?: boolean;        // Roseville = physical office (strongest local signal)
  metaTitle: string;
  metaDescription: string;
  intro: string;
  neighborhoods: string[];
  zips: string[];
  nearby: string[];      // adjacent city slugs
  faqs: Faq[];
  // TODO: add one REAL customer review per city when available (review: {...}).
}

export const cities: City[] = [
  {
    slug: 'roseville',
    name: 'Roseville',
    published: true,
    isHQ: true,
    metaTitle: 'Plumber in Roseville, CA | Poly Plumbing Inc.',
    metaDescription:
      'Local, licensed plumber based in Roseville, CA. Water heaters, repiping, drain cleaning & 24/7 emergency plumbing. Call (916) 849-9181 for fast service.',
    intro:
      'Poly Plumbing is based right here in Roseville, CA — our office is at 1100 Melody Lane, Suite 1030. As your local, licensed plumbing company, we offer fast same-day and 24/7 emergency service to homeowners across Roseville, from Downtown and Diamond Oaks to West Roseville and Sun City.',
    neighborhoods: ['Downtown Roseville', 'West Roseville', 'Diamond Oaks', 'Sun City Roseville', 'Highland Reserve'],
    zips: ['95661', '95678', '95747'],
    nearby: ['rocklin', 'sacramento', 'folsom'],
    faqs: [
      { q: 'Are you local to Roseville?', a: 'Yes — our office is in Roseville at 1100 Melody Lane, Suite 1030, so we’re often the fastest licensed plumber to your door.' },
      { q: 'Do you offer emergency plumbing in Roseville?', a: 'Yes, 24/7. We typically reach Roseville homes within 60 minutes for emergencies.' },
      { q: 'Do you install tankless water heaters in Roseville?', a: 'Yes — tankless installation and tank-to-tankless conversions are one of our specialties for Roseville homes, including the newer developments in West Roseville and Sun City. We size and install high-efficiency systems to code.' },
      { q: 'Can you help with whole-house repiping in Roseville?', a: 'Absolutely. We repipe Roseville homes in copper or PEX, replacing aging or failing pipes with minimal disruption — common in older Downtown Roseville and Diamond Oaks homes.' },
      { q: 'Do you work on remodel and new construction plumbing in Roseville?', a: 'Yes. We handle rough-in and finish plumbing for kitchen and bathroom remodels, additions, ADUs, and new construction throughout Roseville — all code-compliant and inspection-ready.' },
      { q: 'What areas near Roseville do you serve?', a: 'Beyond Roseville, we serve nearby communities like Rocklin, Lincoln, Granite Bay, Citrus Heights, and the wider Greater Sacramento area.' },
    ],
  },
  {
    slug: 'sacramento',
    name: 'Sacramento',
    published: true,
    metaTitle: 'Plumber in Sacramento, CA | Poly Plumbing Inc.',
    metaDescription:
      'Trusted, licensed Sacramento plumber. Water heaters, tankless, repiping, drain cleaning & 24/7 emergency repairs. Call (916) 849-9181 for same-day service.',
    intro:
      'From Midtown and East Sacramento to Land Park, Natomas, and the Pocket, Poly Plumbing delivers licensed, insured plumbing throughout the city of Sacramento. We handle everything from drain cleaning and water heaters to whole-home repipes — with upfront pricing and 24/7 emergency response.',
    neighborhoods: ['Midtown', 'East Sacramento', 'Land Park', 'Natomas', 'Pocket-Greenhaven'],
    zips: ['95814', '95816', '95818', '95820', '95825'],
    nearby: ['west-sacramento', 'rancho-cordova', 'elk-grove'],
    faqs: [
      { q: 'Do you cover all of Sacramento?', a: 'Yes — we serve the city of Sacramento and surrounding communities, including Midtown, East Sac, Land Park, Natomas, and the Pocket.' },
      { q: 'How fast can you get to Sacramento?', a: 'We offer same-day appointments and 24/7 emergency service across Sacramento.' },
      { q: 'Do you install tankless water heaters in Sacramento?', a: 'Yes — tankless installation and tank-to-tankless conversions are one of our specialties for Sacramento homes. We size and install high-efficiency systems to code for endless hot water and lower operating costs.' },
      { q: 'Can you help with whole-house repiping in Sacramento?', a: 'Absolutely. We repipe Sacramento homes in copper or PEX, replacing corroded or failing pipes — common in older East Sacramento and Land Park homes — with minimal disruption.' },
      { q: 'Do you work on remodel and new construction plumbing in Sacramento?', a: 'Yes. We provide rough-in and finish plumbing for kitchen and bathroom remodels, additions, ADUs, and new construction across Sacramento, all to California code.' },
      { q: 'What areas near Sacramento do you serve?', a: 'Beyond the city of Sacramento, we serve Elk Grove, Rancho Cordova, Citrus Heights, West Sacramento, and the surrounding Greater Sacramento area.' },
    ],
  },
  {
    slug: 'rocklin',
    name: 'Rocklin',
    published: true,
    metaTitle: 'Plumber in Rocklin, CA | Poly Plumbing Inc.',
    metaDescription:
      'Licensed Rocklin plumber for water heaters, repiping, drain cleaning & 24/7 emergencies. Fast local service from nearby Roseville. Call (916) 849-9181.',
    intro:
      'Just minutes from our Roseville office, Poly Plumbing provides fast, licensed plumbing throughout Rocklin, CA — including Whitney Ranch, Stanford Ranch, and Sunset Whitney. From water heaters to repipes and emergency repairs, we keep Rocklin homes running.',
    neighborhoods: ['Whitney Ranch', 'Stanford Ranch', 'Sunset Whitney', 'Springfield'],
    zips: ['95677', '95765'],
    nearby: ['roseville', 'loomis', 'lincoln'],
    faqs: [
      { q: 'How quickly can you reach Rocklin?', a: 'Rocklin borders Roseville, where our office is located, so we’re usually one of the fastest licensed plumbers to arrive.' },
      { q: 'Do you offer 24/7 emergency service in Rocklin?', a: 'Yes — our emergency line is staffed 24/7, including holidays.' },
      { q: 'Do you install tankless water heaters in Rocklin?', a: 'Yes — tankless installation and tank-to-tankless conversions are one of our specialties for Rocklin homes, including Whitney Ranch and Stanford Ranch. We size and install high-efficiency systems to code.' },
      { q: 'Can you help with whole-house repiping in Rocklin?', a: 'Absolutely. We repipe Rocklin homes in copper or PEX, replacing aging or failing pipes with minimal disruption to your home.' },
      { q: 'Do you work on remodel and new construction plumbing in Rocklin?', a: 'Yes. We handle rough-in and finish plumbing for kitchen and bathroom remodels, additions, ADUs, and new construction throughout Rocklin — code-compliant and inspection-ready.' },
      { q: 'What areas near Rocklin do you serve?', a: 'Beyond Rocklin, we serve Roseville, Lincoln, Loomis, Granite Bay, and the wider Greater Sacramento area.' },
    ],
  },
  {
    slug: 'folsom',
    name: 'Folsom',
    published: true,
    metaTitle: 'Plumber in Folsom, CA | Poly Plumbing Inc.',
    metaDescription:
      'Licensed Folsom plumber for water heaters, tankless, repiping, drains & 24/7 emergency plumbing across the Greater Sacramento area. Call (916) 849-9181.',
    intro:
      'Poly Plumbing serves Folsom, CA homeowners with licensed, insured plumbing — from Historic Folsom and Empire Ranch to Briggs Ranch. Whether it’s a tankless upgrade, a repipe, or a 24/7 emergency, we deliver clean workmanship and upfront pricing.',
    neighborhoods: ['Historic Folsom', 'Empire Ranch', 'Briggs Ranch', 'American River Canyon'],
    zips: ['95630'],
    nearby: ['sacramento', 'rancho-cordova', 'roseville'],
    faqs: [
      { q: 'Do you serve all of Folsom?', a: 'Yes — we cover Folsom and the surrounding Greater Sacramento area with same-day and emergency service.' },
      { q: 'Can you install a tankless water heater in Folsom?', a: 'Absolutely — tankless installs and tank-to-tankless conversions are one of our specialties.' },
      { q: 'Do you offer emergency plumbing in Folsom?', a: 'Yes — our emergency line is staffed 24/7, and we provide fast response for burst pipes, no hot water, and backups across Folsom.' },
      { q: 'Can you help with whole-house repiping in Folsom?', a: 'Yes. We repipe Folsom homes in copper or PEX, replacing aging or failing pipes with minimal disruption — common in Historic Folsom and Briggs Ranch homes.' },
      { q: 'Do you work on remodel and new construction plumbing in Folsom?', a: 'Yes. We provide rough-in and finish plumbing for kitchen and bathroom remodels, additions, ADUs, and new construction throughout Folsom, all to California code.' },
      { q: 'What areas near Folsom do you serve?', a: 'Beyond Folsom, we serve Rancho Cordova, Roseville, Granite Bay, El Dorado Hills, and the surrounding Greater Sacramento area.' },
    ],
  },

  // ─── STUBS (published:false) — fill content + flip published to launch ───
  { slug: 'elk-grove', name: 'Elk Grove', published: false, metaTitle: 'Plumber in Elk Grove, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['sacramento'], faqs: [] },
  { slug: 'lincoln', name: 'Lincoln', published: false, metaTitle: 'Plumber in Lincoln, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['rocklin', 'roseville'], faqs: [] },
  { slug: 'rancho-cordova', name: 'Rancho Cordova', published: false, metaTitle: 'Plumber in Rancho Cordova, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['sacramento', 'folsom'], faqs: [] },
  { slug: 'auburn', name: 'Auburn', published: false, metaTitle: 'Plumber in Auburn, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['lincoln', 'rocklin'], faqs: [] },
  { slug: 'citrus-heights', name: 'Citrus Heights', published: false, metaTitle: 'Plumber in Citrus Heights, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['roseville', 'carmichael'], faqs: [] },
  { slug: 'granite-bay', name: 'Granite Bay', published: false, metaTitle: 'Plumber in Granite Bay, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['roseville', 'folsom'], faqs: [] },
  { slug: 'carmichael', name: 'Carmichael', published: false, metaTitle: 'Plumber in Carmichael, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['fair-oaks', 'citrus-heights'], faqs: [] },
  { slug: 'fair-oaks', name: 'Fair Oaks', published: false, metaTitle: 'Plumber in Fair Oaks, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['carmichael', 'citrus-heights'], faqs: [] },
  { slug: 'davis', name: 'Davis', published: false, metaTitle: 'Plumber in Davis, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['woodland', 'west-sacramento'], faqs: [] },
  { slug: 'woodland', name: 'Woodland', published: false, metaTitle: 'Plumber in Woodland, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['davis', 'west-sacramento'], faqs: [] },
  { slug: 'west-sacramento', name: 'West Sacramento', published: false, metaTitle: 'Plumber in West Sacramento, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['sacramento', 'davis'], faqs: [] },
  { slug: 'loomis', name: 'Loomis', published: false, metaTitle: 'Plumber in Loomis, CA | Poly Plumbing Inc.', metaDescription: 'TODO', intro: '', neighborhoods: [], zips: [], nearby: ['rocklin', 'roseville'], faqs: [] },
];

export const publishedCities = cities.filter((c) => c.published);
export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
