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
      'Burst pipe, no hot water, or sewage backup? Poly Plumbing offers 24/7 emergency plumbing across the Greater Sacramento area. Fast response — call (916) 849-9181.',
    heroSub: 'Burst pipes, leaks, and backups don’t wait — neither do we. Licensed emergency plumbers available 24/7 across the Sacramento region.',
    intro:
      'When a plumbing emergency hits, every minute counts. Poly Plumbing’s licensed, insured technicians are on call 24 hours a day, 7 days a week throughout the Greater Sacramento area — from Roseville and Rocklin to Sacramento and Folsom. We arrive fast, stop the damage, and fix the problem right the first time.',
    included: [
      { title: 'Burst & leaking pipes', text: 'Rapid shutoff, leak isolation, and permanent copper or PEX repair to stop water damage.' },
      { title: 'Sewer & drain backups', text: 'Emergency drain clearing and sewer diagnostics to get your home flowing again.' },
      { title: 'Water heater failures', text: 'No hot water or a leaking tank? Same-day repair or replacement, all major brands.' },
      { title: 'Overflows & flooding', text: 'Fast containment and repair for overflowing fixtures, supply lines, and valves.' },
    ],
    signs: [
      'Water pooling or actively leaking you can’t stop',
      'No water or a sudden loss of water pressure',
      'Sewage smell or backups in tubs and drains',
      'A water heater that’s leaking or has failed',
    ],
    related: ['water-heater-installation', 'drain-cleaning', 'repiping'],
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
    slug: 'drain-cleaning',
    name: 'Drain Cleaning',
    navLabel: 'Drain Cleaning',
    icon: 'drain',
    image: '/images/services/burst-water-pipe.jpg', // nearest available pipe/water photo — swap when a drain-cleaning photo is added
    published: true,
    metaTitle: 'Drain Cleaning in Sacramento & Roseville, CA | Poly Plumbing',
    metaDescription:
      'Slow or clogged drains? Professional drain cleaning and hydro jetting across the Greater Sacramento area. Fast, clean, guaranteed. Call (916) 849-9181.',
    heroSub: 'Slow, clogged, or smelly drains cleared fast — from kitchen sinks to main sewer lines.',
    intro:
      'Clogged drains are more than an annoyance — they’re a warning sign. Poly Plumbing clears slow and blocked drains throughout the Greater Sacramento area using the right tool for the job, then helps you keep them clear for good.',
    included: [
      { title: 'Sink, tub & shower drains', text: 'Fast clearing of kitchen, bathroom, and laundry drain clogs.' },
      { title: 'Main line & sewer clearing', text: 'Cabling and hydro jetting for stubborn main-line and sewer blockages.' },
      { title: 'Camera inspection', text: 'Video diagnostics to find the real cause — roots, grease, or pipe damage.' },
    ],
    signs: [
      'Water draining slowly or backing up',
      'Gurgling sounds from drains or toilets',
      'Bad smells coming from the drain',
      'Multiple fixtures clogging at once (a main-line sign)',
    ],
    related: ['sewer-line-repair', 'emergency-plumbing', 'leak-detection-repair'],
    faqs: [
      { q: 'Do you use hydro jetting?', a: 'Yes — for grease, scale, and root-clogged lines, hydro jetting clears the pipe far more thoroughly than a basic snake.' },
      { q: 'Can a clog signal a bigger problem?', a: 'It can. Repeated or multi-fixture clogs often point to a main-line or sewer issue, which we confirm with a camera inspection.' },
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
    heroSub: '', intro: '', included: [], related: ['drain-cleaning', 'emergency-plumbing'], faqs: [] },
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
  { slug: 'remodel-plumbing', name: 'Kitchen & Bathroom Remodel Plumbing', navLabel: 'Remodel Plumbing', icon: 'wrench', published: false,
    metaTitle: 'Remodel Plumbing (Kitchen & Bath) in Sacramento, CA | Poly Plumbing',
    metaDescription: 'TODO: remodel plumbing across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: '', intro: '', included: [], related: ['new-construction-adu-plumbing'], faqs: [] },
  { slug: 'commercial-plumbing', name: 'Commercial Plumbing', navLabel: 'Commercial', icon: 'building', published: false,
    metaTitle: 'Commercial Plumbing in Sacramento, CA | Poly Plumbing',
    metaDescription: 'TODO: commercial plumbing across the Greater Sacramento area. Call (916) 849-9181.',
    heroSub: '', intro: '', included: [], related: ['new-construction-adu-plumbing'], faqs: [] },
];

export const publishedServices = services.filter((s) => s.published);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
