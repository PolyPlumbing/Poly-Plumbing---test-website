// ─────────────────────────────────────────────────────────────
// CITY PAGES. Each entry makes /service-areas/<slug>/.
// Add a city only when there is something true and specific to say about it:
// a real job or review there, plus local permit and sewer facts. Google treats
// near-identical city pages as spam.
// Local facts were checked on the agencies' own pages on 2026-12-26.
// ─────────────────────────────────────────────────────────────
import type { Faq, Photo } from './services';
import type { QuoteKey } from './customerQuotes';

export interface City {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSub: string;
  hero?: Photo; // only a photo from that city, or of the business
  intro: string[];
  jobs: { slug: string; text: string }[]; // service slug + why it matters here
  local: { t: string; d: string; link?: { label: string; href: string } }[];
  projects?: { heading: string; text: string; photo?: Photo; link?: { label: string; href: string } }[];
  neighborhoods: string[];
  quotes: QuoteKey[];
  faqs: Faq[];
  nearby: string[]; // other city slugs
}

const work = '/images/work/';

export const cities: City[] = [
  {
    slug: 'roseville',
    name: 'Roseville',
    metaTitle: 'Plumber in Roseville, CA | Poly Plumbing Inc.',
    metaDescription: 'Licensed plumber based in Roseville, CA for bathroom remodels, repipes, water heaters and new construction. 5.0 on Google. Free written estimates: (916) 849-9181.',
    h1: 'Plumber in Roseville, CA',
    heroSub: 'Our office is on Melody Lane. We plumb remodels, repipe older homes and replace water heaters across the city.',
    hero: { src: '/images/owner-truck.jpeg', width: 1100, height: 1091, position: '70% 50%', alt: 'The owner of Poly Plumbing standing beside the company truck' },
    intro: [
      'Roseville is home base for Poly Plumbing, so it is the easiest place for us to look at a job, meet your contractor or come back to finish one.',
      'The work changes with the age of the house. Around Downtown and older streets near it, we look at original pipe and drains. In West Roseville and Highland Reserve, it is more often first water heaters reaching the end of their life and bathrooms being updated.',
    ],
    jobs: [
      { slug: 'remodel-plumbing', text: 'Rough-in and finish plumbing for Roseville bathrooms and kitchens, on your contractor’s schedule.' },
      { slug: 'repiping', text: 'New copper or PEX for older homes with galvanized or leaking pipe.' },
      { slug: 'water-heater-installation', text: 'Tank and tankless replacements with the city permit and inspection handled.' },
      { slug: 'new-construction-adu-plumbing', text: 'Backyard ADUs, additions and custom homes, from the trench to the fixtures.' },
    ],
    local: [
      { t: 'Water heaters need a permit', d: 'The city says every water heater installation and replacement needs a permit and a final inspection.', link: { label: 'Permits explained', href: '/blog/water-heater-permit-roseville/' } },
      { t: 'The sewer line is yours to the main', d: 'In Roseville, the owner is responsible for the sewer lateral from the building to the city main. Call the city first at (916) 774-5750 if you have a backup.', link: { label: 'Who pays for what', href: '/blog/who-is-responsible-for-the-sewer-line/' } },
      { t: 'Shower valves must limit the heat', d: 'When a shower valve is added or replaced in a Roseville remodel, it has to be pressure balanced and set to 120°F at most.', link: { label: 'Remodel checklist', href: '/blog/bathroom-remodel-plumbing-checklist/' } },
    ],
    neighborhoods: ['Downtown Roseville', 'West Roseville', 'Diamond Oaks', 'Sun City Roseville', 'Highland Reserve'],
    quotes: ['timothy'],
    faqs: [
      { q: 'Where is Poly Plumbing located?', a: 'At 1100 Melody Lane, Suite 1030, Roseville, CA 95678. We are open Monday to Saturday, 7am to 7pm. Please call before you come by.' },
      { q: 'Do I need a permit to replace a water heater in Roseville?', a: 'Yes. The city requires a permit and a final inspection for every water heater installation and replacement. We take care of both.' },
      { q: 'Who do I call if my sewer backs up in Roseville?', a: 'Call the city first at (916) 774-5750, day or night. They can tell you whether the problem is in the city main or in your own line. If your line is broken, we can repair or replace it.' },
      { q: 'Do you work with Roseville remodel contractors?', a: 'Yes. We do the rough-in, meet the inspector, and come back for the finish plumbing after tile and cabinets.' },
    ],
    nearby: ['rocklin', 'lincoln', 'antelope'],
  },
  {
    slug: 'rocklin',
    name: 'Rocklin',
    metaTitle: 'Plumber in Rocklin, CA | Poly Plumbing Inc.',
    metaDescription: 'Licensed plumber for Rocklin, CA: new construction, remodels, water heaters, tankless and repipes. Based next door in Roseville. Free written estimates.',
    h1: 'Plumber in Rocklin, CA',
    heroSub: 'New-home rough-ins, remodels and water heaters, from a licensed plumber based next door in Roseville.',
    hero: { src: work + 'new-construction-rough-in-rocklin.jpeg', width: 750, height: 1000, position: '50% 45%', alt: 'Plumbing rough-in through open framing in a new home in Rocklin by Poly Plumbing' },
    intro: [
      'The photo above is one of our jobs in Rocklin: a complete rough-in for a new home, with the drains, vents and water lines run through open framing and ready for inspection.',
      'We do the same quality of work in finished homes, from Stanford Ranch and Whitney Ranch to the older streets around Sunset Whitney.',
    ],
    jobs: [
      { slug: 'new-construction-adu-plumbing', text: 'Underground, rough-in and finish for new homes, additions and ADUs.' },
      { slug: 'tankless-water-heaters', text: 'Tank conversions and replacements for homes with several bathrooms.' },
      { slug: 'remodel-plumbing', text: 'Bathroom and kitchen updates in homes from the 1990s and 2000s.' },
      { slug: 'repiping', text: 'Replacement of Kitec and other failing pipe with copper or PEX.' },
    ],
    local: [
      { t: 'Sewer service comes from SPMUD', d: 'South Placer Municipal Utility District runs the public sewer in Rocklin. The upper lateral, generally the part on your property, is the owner’s responsibility. Their number is (916) 786-8555.', link: { label: 'Who pays for what', href: '/blog/who-is-responsible-for-the-sewer-line/' } },
      { t: 'Check for Kitec', d: 'Kitec pipe was sold from the mid 1990s to 2007, years when a lot of Rocklin was built. Look for orange and blue lines near the water heater.', link: { label: 'How to identify your pipe', href: '/services/repiping/' } },
      { t: 'Permits', d: 'Pipe work inside walls, water heaters and new construction go through the City of Rocklin. We arrange the plumbing permit where one is needed.' },
    ],
    neighborhoods: ['Whitney Ranch', 'Stanford Ranch', 'Sunset Whitney', 'Springfield'],
    quotes: ['yev'],
    faqs: [
      { q: 'Do you take on new construction in Rocklin?', a: 'Yes. We have done a complete residential rough-in here. Send plans and a target date and we will give you a written bid.' },
      { q: 'How do I tell if my Rocklin home has Kitec pipe?', a: 'Look at the pipe near the water heater and in the attic. Kitec is orange for hot and blue for cold, with “Kitec” printed on it. If you find it, have it checked before you remodel or sell.' },
      { q: 'Who handles sewer problems in Rocklin?', a: 'Call SPMUD first at (916) 786-8555. They look after the public sewer. If the fault is in your own lateral, we can repair or replace it.' },
      { q: 'Is Rocklin inside your normal service area?', a: 'Yes. Rocklin borders Roseville, where we are based, and there is no charge for an estimate.' },
    ],
    nearby: ['roseville', 'lincoln', 'folsom'],
  },
  {
    slug: 'lincoln',
    name: 'Lincoln',
    metaTitle: 'Plumber in Lincoln, CA | Poly Plumbing Inc.',
    metaDescription: 'Licensed plumber in Lincoln, CA for tankless water heaters, main water lines, repipes and remodels. See a real Lincoln job and reviews. Free written estimates.',
    h1: 'Plumber in Lincoln, CA',
    heroSub: 'Water service lines, tankless water heaters and remodel plumbing, with real Lincoln jobs to show for it.',
    hero: { src: work + 'lincoln-tankless-installed.jpeg', width: 1125, height: 1500, position: '50% 42%', alt: 'Completed Navien tankless water heater installed by Poly Plumbing in a Lincoln home, with copper water lines and a yellow gas line' },
    intro: [
      'Two of our Google reviews come from Lincoln homeowners: one for a tankless water heater we replaced and relocated, the other for a new main water service.',
      'Many homes in Twelve Bridges, Lincoln Crossing and Sun City Lincoln Hills are now old enough for their first water heater, valves and pressure regulator to wear out. Closer to Downtown, the pipe itself can be the problem.',
    ],
    jobs: [
      { slug: 'tankless-water-heaters', text: 'Conversions, replacements and relocations, including the gas line.' },
      { slug: 'water-line-replacement', text: 'New service between the meter and the house, and leak repair.' },
      { slug: 'repiping', text: 'Copper or PEX in place of leaking, galvanized or Kitec pipe.' },
      { slug: 'remodel-plumbing', text: 'Rough-in and finish plumbing for bathrooms and kitchens.' },
    ],
    local: [
      { t: 'Permits can be filed online', d: 'The City of Lincoln accepts online applications for water heaters, repipes, and sewer, water and gas line work. Remodel permits are filed at the counter. We take care of ours.' },
      { t: 'Check for Kitec', d: 'Kitec pipe was sold from the mid 1990s to 2007, while much of Lincoln was being built. Orange and blue lines near the water heater are the sign.', link: { label: 'How to identify your pipe', href: '/services/repiping/' } },
      { t: 'Slow leaks show up on the bill', d: 'If your water bill jumps for no reason, test the line between the meter and the house. It takes five minutes.', link: { label: 'How to test for a leak', href: '/services/water-line-replacement/' } },
    ],
    projects: [{
      heading: 'A burst water line, replaced from the meter to the house',
      text: 'John’s main water service line had split underground. In two days we ran about 30 feet of new line, rebuilt the riser at the house, and patched the walkway we had to cut.',
      photo: { src: work + 'lincoln-water-line-trench.jpeg', width: 1300, height: 1248, alt: 'New water line bedded in sand in an open trench running from the City of Lincoln meter box to the house' },
      link: { label: 'See the full job', href: '/projects/lincoln-water-line-replacement/' },
    }, {
      heading: 'A tankless water heater moved to a better spot',
      text: 'A Lincoln homeowner’s tankless water heater had failed, and it had been badly placed to begin with. We installed a new Navien unit, moved it, and rerouted the water and gas lines to suit.',
      photo: { src: work + 'lincoln-tankless-reroute.jpeg', width: 1500, height: 1125, alt: 'Rerouted copper water and gas lines in an open wall during the Lincoln tankless job' },
      link: { label: 'See the full job', href: '/services/tankless-water-heater-installation-lincoln/' },
    }],
    neighborhoods: ['Twelve Bridges', 'Lincoln Crossing', 'Sun City Lincoln Hills', 'Downtown Lincoln', 'Verdera', 'Foskett Ranch', 'Lakeside'],
    quotes: ['john', 'david'],
    faqs: [
      { q: 'Do you install tankless water heaters in Lincoln?', a: 'Yes. We have installed and relocated a Navien unit here, and we handle the gas, water and venting work along with the permit.' },
      { q: 'Can you replace the main water line to my house?', a: 'Yes. We start at the meter to confirm where the leak is, then price a repair or a new line in writing.' },
      { q: 'Do you offer free estimates in Lincoln?', a: 'Yes. Estimates are free, in writing, and come with no obligation.' },
      { q: 'What areas near Lincoln do you serve?', a: 'Rocklin, Roseville, Loomis, Granite Bay and nearby Placer County communities.' },
    ],
    nearby: ['rocklin', 'roseville', 'antelope'],
  },
  {
    slug: 'folsom',
    name: 'Folsom',
    metaTitle: 'Plumber in Folsom, CA | Poly Plumbing Inc.',
    metaDescription: 'Licensed plumber for Folsom, CA: pinhole leaks and repipes, tankless water heaters and bathroom remodels. See local work. Free written estimates.',
    h1: 'Plumber in Folsom, CA',
    heroSub: 'Copper pinhole leaks, tankless water heaters and bathroom remodels for Folsom homes.',
    hero: { src: work + 'dual-tankless-install-folsom.jpeg', width: 750, height: 1000, position: '50% 40%', alt: 'Two tankless water heaters installed side by side in Folsom by Poly Plumbing' },
    intro: [
      'We have installed a pair of tankless water heaters in Folsom, shown above, and finished the plumbing for a bathroom remodel here.',
      'Folsom homeowners also ask about pinhole leaks. A single leak in copper pipe can be repaired. When they keep coming, it is time to compare the cost of the next few repairs with a repipe.',
    ],
    jobs: [
      { slug: 'repiping', text: 'Copper or PEX for homes with repeated pinhole leaks.' },
      { slug: 'tankless-water-heaters', text: 'Single and double units, with the gas and venting to match.' },
      { slug: 'remodel-plumbing', text: 'Shower valves, rain heads and complete bathroom rough-ins.' },
      { slug: 'water-heater-installation', text: 'Tank replacement and repair.' },
    ],
    local: [
      { t: 'Pinhole leaks in copper', d: 'Enough Folsom homes reported pinhole leaks that the city brought in outside experts to study its water and the failed pipe. The city also began adding orthophosphate, which coats the inside of copper pipe.', link: { label: 'City of Folsom investigation', href: 'https://www.folsom.ca.us/government/pinhole-leaks-investigation' } },
      { t: 'Keep a record of each leak', d: 'Note the date, the room and whether the line was hot or cold, and keep the piece that was cut out. It helps us judge whether you need a repair or a repipe.' },
      { t: 'Historic Folsom', d: 'Older homes near Sutter Street can have several generations of pipe joined together. We trace what is there before pricing a remodel.' },
    ],
    neighborhoods: ['Historic Folsom', 'Empire Ranch', 'Briggs Ranch', 'American River Canyon'],
    quotes: ['ralphy'],
    faqs: [
      { q: 'I have a pinhole leak in Folsom. Do I need a repipe?', a: 'Not after one leak. If you have had two or three in different places, ask for a repipe price as well, so you can compare it with what repairs and drywall have already cost you.' },
      { q: 'Should I repipe with copper or PEX?', a: 'PEX doesn’t corrode, so it can’t develop the pitting that causes pinholes in copper. Copper still has its place. We go over both for your house.' },
      { q: 'Can one home need two tankless water heaters?', a: 'Yes, when several showers run at once or bathrooms are far apart. The Folsom job on this page uses two units side by side.' },
      { q: 'Do you cover El Dorado Hills too?', a: 'Yes. We work in Folsom, El Dorado Hills, Granite Bay and nearby communities.' },
    ],
    nearby: ['sacramento', 'roseville', 'rocklin'],
  },
  {
    slug: 'sacramento',
    name: 'Sacramento',
    metaTitle: 'Plumber in Sacramento, CA | Poly Plumbing Inc.',
    metaDescription: 'Licensed plumber for Sacramento, CA homes: remodels, repipes of old galvanized pipe, sewer and water lines, tankless water heaters. Free written estimates.',
    h1: 'Plumber in Sacramento, CA',
    heroSub: 'Remodel plumbing, repipes and underground lines for Sacramento’s older homes and newer ones.',
    hero: { src: work + 'bathroom-remodel-plumbing-sacramento.jpeg', width: 750, height: 1000, position: '50% 70%', alt: 'Finished bathroom remodel in Sacramento with a freestanding tub and tiled shower, plumbed by Poly Plumbing' },
    intro: [
      'We plumbed the Sacramento bathroom above from rough-in to finished fixtures, including a freestanding tub with a wall-mounted filler.',
      'In Midtown, East Sacramento and Land Park, the surprise is usually behind the wall: galvanized water pipe, cast iron drains, and repairs from several decades. A remodel is the best time to replace them. In Natomas and the Pocket, water heaters and fixtures come up more often.',
    ],
    jobs: [
      { slug: 'remodel-plumbing', text: 'Bathrooms and kitchens, including the old pipe we find on the way.' },
      { slug: 'repiping', text: 'Galvanized pipe replaced with copper or PEX in older homes.' },
      { slug: 'sewer-line-repair', text: 'Clay and cast iron sewer lines repaired or replaced.' },
      { slug: 'new-construction-adu-plumbing', text: 'Backyard cottages, garage conversions and additions.' },
    ],
    local: [
      { t: 'Two different sewer agencies', d: 'Depending on the address, the public sewer is run by the city or by SacSewer. Where SacSewer serves you, it owns the lower lateral near the street and you own the upper lateral from the house.', link: { label: 'Who pays for what', href: '/blog/who-is-responsible-for-the-sewer-line/' } },
      { t: 'City or county permits', d: 'A Sacramento mailing address doesn’t always mean you are inside city limits. Outside them, permits come from Sacramento County. We check which one applies.' },
      { t: 'Before you open a wall', d: 'If your house was built before the 1960s, ask for the supply and drain pipe to be checked before the remodel price is final. It avoids the most common surprise.', link: { label: 'Remodel checklist', href: '/blog/bathroom-remodel-plumbing-checklist/' } },
    ],
    neighborhoods: ['Midtown', 'East Sacramento', 'Land Park', 'Natomas', 'Pocket-Greenhaven'],
    quotes: ['andrey'],
    faqs: [
      { q: 'Do you repipe older Sacramento homes?', a: 'Yes. We replace galvanized supply lines with copper or PEX. Many of these homes have a crawlspace, which often means fewer wall openings.' },
      { q: 'Do you clear clogged drains in Sacramento?', a: 'No. We repair and replace pipe, but we don’t snake drains. If a drain company finds a broken line, send us the video and we can price the repair.' },
      { q: 'Do you plumb ADUs in Sacramento?', a: 'Yes, both new cottages and garage conversions. The first thing to check is how the ADU will connect to the sewer.' },
      { q: 'Which parts of Sacramento do you cover?', a: 'All of the city, including Midtown, East Sacramento, Land Park, Natomas and the Pocket, along with nearby communities such as Citrus Heights and Antelope.' },
    ],
    nearby: ['antelope', 'folsom', 'roseville'],
  },
  {
    slug: 'antelope',
    name: 'Antelope',
    metaTitle: 'Plumber in Antelope, CA | Poly Plumbing Inc.',
    metaDescription: 'Licensed plumber for Antelope, CA. See how we repiped an Antelope home from galvanized to PEX and added two tankless water heaters. Free written estimates.',
    h1: 'Plumber in Antelope, CA',
    heroSub: 'Repipes, tankless water heaters and remodel plumbing, a short drive from our Roseville office.',
    intro: [
      'Antelope sits next to Roseville, but it is part of unincorporated Sacramento County. That changes who issues your permit and who runs your sewer.',
      'One of the jobs our customers have reviewed is here: a whole-home repipe with two tankless water heaters.',
    ],
    jobs: [
      { slug: 'repiping', text: 'Old galvanized or leaking pipe replaced with copper or PEX.' },
      { slug: 'tankless-water-heaters', text: 'One or two units, with recirculation if you want faster hot water.' },
      { slug: 'water-heater-installation', text: 'Tank replacement with the county permit handled.' },
      { slug: 'remodel-plumbing', text: 'Bathroom and kitchen rough-in and finish plumbing.' },
    ],
    local: [
      { t: 'Permits come from the county', d: 'Sacramento County issues permits for Antelope. Its list of permit work includes water heaters, water service, gas lines and sewer lines.', link: { label: 'Sacramento County permit questions', href: 'https://development.saccounty.gov/us/en/building-permits-inspection/frequently-asked-questions.html' } },
      { t: 'Sewer lines are split in two', d: 'Where SacSewer runs the public sewer, the owner looks after the upper lateral from the house and SacSewer looks after the lower lateral near the street.', link: { label: 'Who pays for what', href: '/blog/who-is-responsible-for-the-sewer-line/' } },
    ],
    projects: [{
      heading: 'Galvanized to PEX, with two tankless water heaters',
      text: 'Vadim’s Antelope home had galvanized water pipe. We repiped it in PEX and installed two tankless water heaters with a recirculation system. Vadim reports much better water pressure and hot water that doesn’t run out.',
      link: { label: 'More about repiping', href: '/services/repiping/' },
    }],
    neighborhoods: [],
    quotes: ['vadim'],
    faqs: [
      { q: 'Who issues plumbing permits in Antelope?', a: 'Sacramento County, because Antelope is unincorporated. Roseville’s building department doesn’t cover it, even though the city is next door. We arrange the permit for our work.' },
      { q: 'Will a repipe improve my water pressure?', a: 'It does when old galvanized pipe is the cause, because rust narrows it from the inside. If the cause is a failing pressure regulator, that is a much smaller job, so we check it first.' },
      { q: 'What does a recirculation system do?', a: 'It keeps hot water close to your taps, so you don’t stand waiting for it. It is easiest to add during a repipe or a tankless installation.' },
    ],
    nearby: ['roseville', 'sacramento', 'rocklin'],
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug)!;

/** Places we serve that don't have their own page. */
export const otherAreas = ['Granite Bay', 'El Dorado Hills', 'Citrus Heights', 'Loomis', 'Elk Grove', 'Rancho Cordova'];
