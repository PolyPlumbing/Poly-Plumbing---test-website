// ─────────────────────────────────────────────────────────────
// Blog articles — single source for /blog, /blog/[slug], and the
// homepage preview. Add an entry to publish a new article.
// Keep advice general and accurate; do not fabricate specific claims.
// ─────────────────────────────────────────────────────────────
export interface Article {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string; // display, e.g. "June 1, 2026"
  datePublished: string; // ISO, e.g. "2026-06-01"
  readTime: string; // e.g. "4 min read"
  image: string;
  imageAlt: string;
  intro: string;
  sections: { h: string; p: string }[];
}

export const articles: Article[] = [
  {
    slug: 'tank-vs-tankless-water-heaters',
    title: 'Tank vs. Tankless Water Heaters: Which Is Right for Your Home?',
    category: 'Water Heaters',
    excerpt:
      'We break down the pros, cons, and long-term costs of both options so you can make the best choice for your family.',
    date: 'June 1, 2026',
    datePublished: '2026-06-01',
    readTime: '4 min read',
    image: '/images/services/tankless.jpeg',
    imageAlt: 'Tankless water heater installed in a Sacramento-area home',
    intro:
      'Choosing a new water heater comes down to how your household uses hot water, your budget, and how long you plan to stay in your home. Here’s a clear comparison to help you decide between a traditional tank and a tankless system.',
    sections: [
      {
        h: 'Traditional Tank Water Heaters',
        p: 'Tank units store and continuously heat 40–50 gallons of water. They cost less up front and are simple to install or replace, but they take up more space and typically last 8–12 years.',
      },
      {
        h: 'Tankless Water Heaters',
        p: 'Tankless (on-demand) units heat water only as you need it, which can lower energy use and free up space. They cost more up front and may need gas or electrical upgrades, but often last 20+ years.',
      },
      {
        h: 'Which One Is Right for You?',
        p: 'If you want the lowest upfront cost, a tank is usually the practical choice. If you value energy efficiency, endless hot water, and long-term value — and plan to stay in your home — tankless is worth considering. We’re happy to walk you through both for your specific setup.',
      },
    ],
  },
  {
    slug: 'warning-signs-you-need-a-repipe',
    title: 'Warning Signs You Need a Repipe Before It’s an Emergency',
    category: 'Repiping',
    excerpt:
      'Discolored water, low pressure, and frequent leaks are signs your pipes may be failing. Here’s what to watch for.',
    date: 'May 22, 2026',
    datePublished: '2026-05-22',
    readTime: '3 min read',
    image: '/images/services/repipe.jpg',
    imageAlt: 'Whole-home repipe with copper and PEX piping',
    intro:
      'Aging or failing pipes rarely fail all at once — they usually give you warning signs first. Catching these early can save you from water damage and emergency repairs. Here are the most common signs it may be time for a repipe.',
    sections: [
      { h: 'Discolored or Rusty Water', p: 'Brown, yellow, or metallic-tasting water often points to corrosion inside older galvanized pipes.' },
      { h: 'Low or Inconsistent Water Pressure', p: 'Mineral buildup and corrosion narrow pipes over time, reducing flow at your faucets and showers.' },
      { h: 'Frequent or Recurring Leaks', p: 'If you’re repairing pinhole leaks more than once, the rest of the system is likely nearing the end of its life.' },
      { h: 'Older Pipe Materials', p: 'Homes with galvanized steel or older polybutylene plumbing are common candidates for a copper or PEX repipe.' },
      { h: 'When to Call a Plumber', p: 'If you’re seeing more than one of these signs, a licensed plumber can inspect your system and recommend whether targeted repairs or a full repipe makes more sense.' },
    ],
  },
  {
    slug: 'what-to-do-when-a-pipe-bursts',
    title: 'What To Do When a Pipe Bursts: A Step-by-Step Homeowner Guide',
    category: 'Emergency Tips',
    excerpt:
      'Stay calm. Here’s exactly what to do in the first 15 minutes to minimize damage before your plumber arrives.',
    date: 'May 10, 2026',
    datePublished: '2026-05-10',
    readTime: '5 min read',
    image: '/images/services/burst-water-pipe.jpg',
    imageAlt: 'Burst water pipe being repaired',
    intro:
      'A burst pipe can release a lot of water quickly, so acting fast in the first few minutes makes a real difference. Here’s a simple step-by-step to follow before your plumber arrives.',
    sections: [
      { h: '1. Shut Off the Water', p: 'Find your main water shut-off valve and turn it clockwise to stop the flow. Knowing where this valve is ahead of time saves critical minutes.' },
      { h: '2. Turn Off the Water Heater', p: 'If the burst is on a hot-water line, switch off your water heater so it doesn’t run dry or build pressure.' },
      { h: '3. Drain the Faucets', p: 'Open cold-water faucets to relieve pressure and clear remaining water from the lines.' },
      { h: '4. Protect Your Home', p: 'Move valuables away from the water, soak up standing water, and document any damage with photos for your records.' },
      { h: '5. Call a Licensed Plumber', p: 'Call a professional right away for emergency repair. Poly Plumbing offers 24/7 emergency response across the Greater Sacramento area.' },
    ],
  },
];
