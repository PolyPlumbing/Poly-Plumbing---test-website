// ─────────────────────────────────────────────────────────────
// SERVICE PAGES — data-driven. Each published:true item generates
// /services/<slug>/ from the [service].astro template.
// To launch a new service later: fill content + set published:true.
// ─────────────────────────────────────────────────────────────
export interface Faq { q: string; a: string; }

export interface Service {
  slug: string;
  name: string;          // full name, used in H1/breadcrumb/title
  navLabel: string;      // short label for nav/footer
  icon: string;          // icon key (see IconMap in components)
  image?: string;        // served path under /images/services/ — must be a real file in public/
  published: boolean;
  ownPage?: boolean;     // true = has its own .astro file instead of the shared template
  metaTitle: string;
  metaDescription: string;
  heroSub: string;
  intro: string;
  included: { title: string; text: string }[];
  signs?: string[];
  related: string[];     // related service slugs
  faqs: Faq[];
}

export const services: Service[] = [
  {
    slug: 'emergency-plumbing',
    name: 'Emergency Plumbing',
    navLabel: 'Emergency Plumbing',
    icon: 'bell',
    image: '/images/services/emergency.jpeg',
    published: true,
    metaTitle: '24/7 Emergency Plumber in Sacramento & Roseville, CA | Poly Plumbing',
    metaDescription:
      'Burst pipe, no hot water, or a leak you can’t stop? Poly Plumbing offers 24/7 emergency plumbing across the Greater Sacramento area. Fast response — call (916) 849-9181.',
    heroSub: 'Burst pipes, leaks, and failed water heaters don’t wait — neither do we. Licensed emergency plumbers available 24/7 across the Sacramento region.',
    intro:
      'When a plumbing emergency hits, every minute counts. Poly Plumbing’s licensed, insured technicians are on call 24 hours a day, 7 days a week throughout the Greater Sacramento area — from Roseville and Rocklin to Sacramento and Folsom. We arrive fast, stop the damage, and fix the problem right the first time.',
    included: [
      { title: 'Burst & leaking pipes', text: 'Rapid shutoff, leak isolation, and permanent copper or PEX repair to stop water damage.' },
      { title: 'Water line breaks', text: 'Repair or replacement of a broken water service line to get your home’s water back on.' },
      { title: 'Water heater failures', text: 'No hot water or a leaking tank? Same-day repair or replacement, all major brands.' },
      { title: 'Flooding from failed parts', text: 'Fast shutoff and repair for failed supply lines, fixtures, and valves.' },
    ],
    signs: [
      'Water pooling or actively leaking you can’t stop',
      'No water or a sudden loss of water pressure',
      'A water heater that’s leaking or has failed',
    ],
    related: ['water-heater-installation', 'tankless-water-heaters', 'repiping'],
    faqs: [
      { q: 'Are you really available 24/7?', a: 'Yes. Our emergency line is staffed 24 hours a day, 7 days a week, 365 days a year — including holidays.' },
      { q: 'How fast can you get here?', a: 'For emergencies we typically arrive within 60–90 minutes anywhere in the Greater Sacramento area.' },
      { q: 'What should I do first?', a: 'Shut off your main water valve if water is flowing, then call (916) 849-9181 and we’ll walk you through next steps.' },
    ],
  },
  {
    slug: 'water-heater-installation',
    name: 'Water Heater Installation & Repair',
    navLabel: 'Water Heaters',
    icon: 'heater',
    image: '/images/services/tankless.jpeg', // nearest available water-heater photo — swap when a tank install photo is added
    published: true,
    metaTitle: 'Water Heater Installation & Repair in Sacramento, CA | Poly Plumbing',
    metaDescription:
      'Tank & tankless water heater installation, repair, and replacement across the Greater Sacramento area. All major brands, same-day service. Call (916) 849-9181.',
    heroSub: 'Tank and tankless water heater installation, repair, and replacement — all major brands, same-day service available.',
    intro:
      'A reliable water heater is something you only think about when it stops working. Poly Plumbing installs, repairs, and replaces tank and tankless water heaters throughout the Greater Sacramento area, with upfront pricing and clean, code-compliant work that lasts.',
    included: [
      { title: 'New installations', text: 'Right-sized tank or tankless systems matched to your household’s hot-water demand.' },
      { title: 'Repairs', text: 'Diagnostics and repair for pilot, thermostat, element, valve, and leak issues.' },
      { title: 'Replacements', text: 'Fast same-day swap-outs when your old unit fails, with proper disposal of the old tank.' },
      { title: 'Maintenance', text: 'Flushing and anode service to extend the life of your existing water heater.' },
    ],
    signs: [
      'Water that never gets hot enough or runs out fast',
      'Rusty, discolored, or smelly hot water',
      'Popping or rumbling noises from the tank',
      'Water pooling around the base of the unit',
    ],
    related: ['tankless-water-heaters', 'repiping', 'emergency-plumbing'],
    faqs: [
      { q: 'Should I repair or replace my water heater?', a: 'If your unit is 8–12+ years old, leaking, or needs a major repair, replacement is usually the better long-term value. We give you the honest math upfront.' },
      { q: 'How long does installation take?', a: 'Most standard tank replacements are completed in a few hours; tankless conversions take longer due to gas and venting work.' },
      { q: 'Which brands do you install?', a: 'We work with all major brands and will recommend the best fit for your home and budget.' },
    ],
  },
  {
    slug: 'tankless-water-heaters',
    name: 'Tankless Water Heater Installation',
    navLabel: 'Tankless Water Heaters',
    icon: 'flame',
    image: '/images/services/tankless.jpeg',
    published: true,
    metaTitle: 'Tankless Water Heater Installation in Sacramento, CA | Poly Plumbing',
    metaDescription:
      'Endless hot water and lower energy bills. Expert tankless water heater installation & conversion across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: 'Endless hot water, lower energy bills, and a smaller footprint — expert tankless installation and conversions.',
    intro:
      'Tankless water heaters deliver endless hot water on demand while saving space and energy. Poly Plumbing handles full tankless installations and tank-to-tankless conversions across the Greater Sacramento area, including the gas, venting, and water-line work done right.',
    included: [
      { title: 'Tankless installation', text: 'Professional sizing and installation of gas or electric tankless units.' },
      { title: 'Tank-to-tankless conversion', text: 'Complete conversions including gas line upsizing and proper venting.' },
      { title: 'Repair & descaling', text: 'Maintenance and repair to keep your tankless running at peak efficiency.' },
    ],
    signs: [
      'You run out of hot water with multiple fixtures running',
      'You want lower monthly energy bills',
      'You need to reclaim space from a bulky tank',
      'Your existing tank is due for replacement',
    ],
    related: ['water-heater-installation', 'repiping', 'emergency-plumbing'],
    faqs: [
      { q: 'Is a tankless water heater worth it?', a: 'For many households, yes — endless hot water, lower energy use, and a 20+ year lifespan often offset the higher upfront cost.' },
      { q: 'Can I convert my existing tank to tankless?', a: 'In most cases, yes. We assess your gas line, venting, and demand to confirm the right unit before quoting.' },
    ],
  },
  {
    slug: 'repiping',
    name: 'Whole-Home Repiping (Copper & PEX)',
    navLabel: 'Repiping',
    icon: 'pipe',
    image: '/images/services/repipe.jpg',
    published: true,
    metaTitle: 'Whole-Home Repiping (Copper & PEX) in Sacramento, CA | Poly Plumbing',
    metaDescription:
      'Failing or galvanized pipes? Whole-home repiping in copper and PEX across the Greater Sacramento area for better pressure and reliability. Call (916) 849-9181.',
    heroSub: 'Replace aging or failing pipes with clean copper or PEX — better pressure, water quality, and decades of reliability.',
    intro:
      'Old galvanized and failing pipes cause rusty water, weak pressure, and recurring leaks. Poly Plumbing performs whole-home repipes in copper and PEX across the Greater Sacramento area with minimal disruption — restoring pressure and giving you decades of dependable, leak-free plumbing. (See our Whole-Home Repipe project in Roseville.)',
    included: [
      { title: 'Whole-home repipe', text: 'Complete replacement of supply lines in copper or PEX, permitted and inspected.' },
      { title: 'Partial repipe & re-routes', text: 'Targeted replacement of failing sections and slab/leak re-routes.' },
      { title: 'Clean restoration', text: 'Careful access and clean patching to minimize disruption to your home.' },
    ],
    signs: [
      'Rusty or discolored water',
      'Low or inconsistent water pressure',
      'Frequent pinhole leaks',
      'Old galvanized piping in the home',
    ],
    related: ['water-heater-installation', 'leak-detection-repair', 'emergency-plumbing'],
    faqs: [
      { q: 'Copper or PEX — which is better?', a: 'Both are excellent; the right choice depends on your home, budget, and water conditions. We’ll walk you through the trade-offs before any work begins.' },
      { q: 'How long does a repipe take?', a: 'Most whole-home repipes are completed in a few days, with water restored each evening and minimal disruption.' },
      { q: 'Will my walls be a mess?', a: 'We plan access points carefully and patch cleanly. Final paint/texture is typically handled separately, and we’ll advise on scope.' },
    ],
  },

  // ─── STUBS (published:false) — fill content + flip published to launch ───
  { slug: 'leak-detection-repair', name: 'Leak Detection & Repair', navLabel: 'Leak Repair', icon: 'drop', published: false,
    metaTitle: 'Leak Detection & Repair in Sacramento, CA | Poly Plumbing',
    metaDescription: 'TODO: leak detection & repair across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: '', intro: '', included: [], related: ['repiping', 'emergency-plumbing'], faqs: [] },
  { slug: 'sewer-line-repair', name: 'Sewer Line Repair & Replacement', navLabel: 'Sewer Line', icon: 'pipe', published: false,
    metaTitle: 'Sewer Line Repair & Replacement in Sacramento, CA | Poly Plumbing',
    metaDescription: 'TODO: sewer line repair & replacement across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: '', intro: '', included: [], related: ['repiping', 'emergency-plumbing'], faqs: [] },
  { slug: 'gas-line-services', name: 'Gas Line Installation & Repair', navLabel: 'Gas Lines', icon: 'flame', published: false,
    metaTitle: 'Gas Line Installation & Repair in Sacramento, CA | Poly Plumbing',
    metaDescription: 'TODO: gas line services across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: '', intro: '', included: [], related: ['tankless-water-heaters'], faqs: [] },
  { slug: 'water-line-replacement', name: 'Water Line Replacement', navLabel: 'Water Line', icon: 'pipe', published: false,
    metaTitle: 'Main Water Line Replacement in Sacramento, CA | Poly Plumbing',
    metaDescription: 'TODO: main water line replacement across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: '', intro: '', included: [], related: ['repiping'], faqs: [] },
  { slug: 'new-construction-adu-plumbing', name: 'New Construction & ADU Plumbing', navLabel: 'New Construction & ADUs', icon: 'building', published: false,
    metaTitle: 'New Construction & ADU Plumbing in Sacramento, CA | Poly Plumbing',
    metaDescription: 'TODO: new construction & ADU plumbing across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: '', intro: '', included: [], related: ['remodel-plumbing'], faqs: [] },
  // Has its own page file: src/pages/services/remodel-plumbing.astro
  {
    slug: 'remodel-plumbing', name: 'Kitchen & Bathroom Remodel Plumbing', navLabel: 'Remodel Plumbing', icon: 'wrench', published: true, ownPage: true,
    metaTitle: 'Bathroom & Kitchen Remodel Plumber in Roseville | Poly Plumbing',
    metaDescription: 'Rough-in and finish plumbing for bathroom and kitchen remodels, additions and ADUs in Roseville and Greater Sacramento. Licensed, 5.0 on Google. Free written estimates.',
    heroSub: 'We rough in the pipes, get them inspected, and come back to set your fixtures once the tile is done.',
    intro: 'We do the plumbing side of your remodel, from the first drain to the last trim plate. We can work directly for you or alongside your contractor.',
    included: [], related: ['repiping', 'tankless-water-heaters'],
    faqs: [
      { q: 'Do you do the whole remodel or only the plumbing?', a: 'Only the plumbing. Tile, walls, cabinets and electrical are handled by your contractor or the trades you choose. We plan our visits around their work.' },
      { q: 'When should I call a plumber for a remodel?', a: 'Before demolition if you can, while the layout can still change. Moving a drain a short distance on paper can save a lot of work in the floor.' },
      { q: 'Should I buy the fixtures first?', a: 'Choose them early, and have the shower valve and any wall-mounted faucets on site before rough-in, because those parts go inside the wall. Toilets, sinks and trim can come later.' },
      { q: 'Does remodel plumbing need a permit?', a: 'Usually yes when pipes inside walls or floors are moved or added. Swapping a faucet or toilet in the same spot usually does not. Rules depend on your city, and we tell you what applies before work begins.' },
      { q: 'How much does the plumbing for a bathroom remodel cost?', a: 'It depends on how far the fixtures move, whether the house has a slab or a crawlspace, and the fixtures you choose. We look at the room and give you a free written price.' },
      { q: 'Is the work under warranty?', a: 'Yes. Our workmanship is covered for one year.' },
    ],
  },
  { slug: 'commercial-plumbing', name: 'Commercial Plumbing', navLabel: 'Commercial', icon: 'building', published: false,
    metaTitle: 'Commercial Plumbing in Sacramento, CA | Poly Plumbing',
    metaDescription: 'TODO: commercial plumbing across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: '', intro: '', included: [], related: ['new-construction-adu-plumbing'], faqs: [] },
];

export const publishedServices = services.filter((s) => s.published);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
