// ─────────────────────────────────────────────────────────────
// SERVICE PAGES. Each entry makes /services/<slug>/ through
// pages/services/[service].astro, and is listed on /services/, in the
// sitemap, in llms.txt and in the business schema.
// Only describe work Poly really does. No arrival times, no 24/7, no
// drain cleaning, and no prices or project counts until Max confirms them.
// ─────────────────────────────────────────────────────────────
import type { QuoteKey } from './customerQuotes';

export interface Faq { q: string; a: string; }
export interface Photo { src: string; alt: string; width: number; height: number; position?: string; caption?: string; }

export interface Service {
  slug: string;
  name: string; // used in breadcrumbs, links and schema
  short: string; // one line for lists of services
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSub: string;
  hero: Photo;
  intro: string;
  scopeHeading: string;
  scope: { h: string; items: string[] }[];
  stepsHeading: string;
  steps: { t: string; d: string }[];
  photos: Photo[];
  /** Comparison that helps someone decide (copper or PEX, tank or tankless…) */
  table?: { heading: string; lede: string; columns: string[]; rows: string[][] };
  factorsHeading: string;
  factorsLede: string;
  factors: { t: string; d: string }[];
  quotesHeading: string;
  quotes: QuoteKey[];
  faqs: Faq[];
  ctaHeading: string;
  formService: string; // preselected "Type of work" in the form
  related: string[];
  guides: string[]; // blog slugs
  projects?: { name: string; text: string; href: string }[]; // finished jobs with their own page
}

const work = '/images/work/';

export const services: Service[] = [
  {
    slug: 'remodel-plumbing',
    name: 'Bathroom and kitchen remodel plumbing',
    short: 'Rough-in and finish plumbing for bathrooms and kitchens, alongside your contractor or directly for you.',
    metaTitle: 'Bathroom & Kitchen Remodel Plumber in Roseville, CA',
    metaDescription: 'Rough-in and finish plumbing for bathroom and kitchen remodels, additions and ADUs in Roseville and Greater Sacramento. Licensed. Free written estimates.',
    h1: 'Bathroom and kitchen remodel plumbing in Roseville and Greater Sacramento',
    heroSub: 'We rough in the pipes, get them inspected, and come back to set your fixtures once the tile is done.',
    hero: { src: work + 'bathroom-remodel-plumbing-sacramento.jpeg', width: 750, height: 1000, position: '50% 70%', alt: 'Finished bathroom remodel in Sacramento with a freestanding tub, wall-mounted filler and tiled shower, plumbed by Poly Plumbing' },
    intro: 'We do the plumbing side of your remodel, from the first drain to the last trim plate. We can work directly for you or alongside your contractor.',
    scopeHeading: 'What we take care of',
    scope: [
      { h: 'Bathrooms', items: ['Moving or adding drains and water lines', 'Shower valves, rain heads and handhelds', 'Tubs, freestanding tubs and wall-mounted fillers', 'Shower drains and pans', 'Toilets, vanities and faucets'] },
      { h: 'Kitchens', items: ['Relocating the sink or adding one in an island', 'Dishwasher and refrigerator water lines', 'Faucets, pot fillers and disposals', 'New shutoff valves', 'Gas line for a new range'] },
      { h: 'Additions and ADUs', items: ['Water, drain and vent rough-in', 'Tying into the existing sewer and water lines', 'Water heater sizing for the extra load', 'Finish plumbing at the end of the job'] },
    ],
    stepsHeading: 'How a remodel runs',
    steps: [
      { t: 'Walkthrough and written price', d: 'We look at the existing plumbing, go over your layout and fixture list, and put the price in writing.' },
      { t: 'Rough-in', d: 'With the walls open, we run the new water and drain lines and set the shower valve at the right height and depth for your tile.' },
      { t: 'Inspection', d: 'Where the job needs a permit, the rough plumbing is tested and inspected before anything is covered.' },
      { t: 'Tile and walls', d: 'Your contractor closes up and finishes the room. We stay reachable if a measurement or fixture changes.' },
      { t: 'Finish plumbing', d: 'We come back to set the fixtures and trim, test everything and clean up.' },
    ],
    photos: [
      { src: work + 'shower-pan-rough-in-bathroom-remodel.jpeg', width: 750, height: 1000, alt: 'Shower rough-in with new supply lines, mixing valve and drain in an open wall', caption: 'Rough-in: new drain, supply lines and valve before the walls close' },
      { src: work + 'shower-valve-install-elk-grove.jpeg', width: 750, height: 1000, alt: 'Copper shower valve set in framing in Elk Grove', caption: 'Shower valve set in the framing, Elk Grove' },
    ],
    factorsHeading: 'What changes the price',
    factorsLede: 'Two bathrooms of the same size can cost very different amounts to plumb. These four things matter most.',
    factors: [
      { t: 'Moving fixtures', d: 'Keeping the toilet, tub and shower where they are costs less than moving their drains.' },
      { t: 'What’s under the floor', d: 'A crawlspace is easier to work in than a concrete slab, which has to be cut and patched.' },
      { t: 'The age of the pipe', d: 'With the walls open, it is often the cheapest time to replace old galvanized lines.' },
      { t: 'The fixtures you choose', d: 'Wall-mounted fillers, multiple shower heads and body sprays need more pipe and valves.' },
    ],
    quotesHeading: 'What remodel customers say',
    quotes: ['yev', 'ralphy', 'timothy'],
    faqs: [
      { q: 'Do you do the whole remodel or only the plumbing?', a: 'Only the plumbing. Tile, walls, cabinets and electrical are handled by your contractor or the trades you choose. We plan our visits around their work.' },
      { q: 'When should I call a plumber for a remodel?', a: 'Before demolition if you can, while the layout can still change. Moving a drain a short distance on paper can save a lot of work in the floor.' },
      { q: 'Should I buy the fixtures first?', a: 'Choose them early, and have the shower valve and any wall-mounted faucets on site before rough-in, because those parts go inside the wall. Toilets, sinks and trim can come later.' },
      { q: 'Does remodel plumbing need a permit?', a: 'Usually yes when pipes inside walls or floors are moved or added. Swapping a faucet or toilet in the same spot usually does not. Rules depend on your city, and we tell you what applies before work begins.' },
      { q: 'How much does the plumbing for a bathroom remodel cost?', a: 'It depends on how far the fixtures move, whether the house has a slab or a crawlspace, and the fixtures you choose. We look at the room and give you a free written price.' },
      { q: 'Is the work under warranty?', a: 'Yes. Our workmanship is covered for one year.' },
    ],
    ctaHeading: 'Planning a remodel?',
    formService: 'Bathroom or kitchen remodel',
    related: ['repiping', 'new-construction-adu-plumbing', 'tankless-water-heaters'],
    guides: ['bathroom-remodel-plumbing-checklist'],
  },
  {
    slug: 'repiping',
    name: 'Whole-home repiping',
    short: 'Old galvanized, leaking or failing water pipe replaced with new copper or PEX.',
    metaTitle: 'Whole-House Repiping in Roseville, CA | Poly Plumbing',
    metaDescription: 'Whole-house repipes in copper or PEX for Roseville and Greater Sacramento homes with galvanized, Kitec or leaking pipe. Free written estimates.',
    h1: 'Whole-house repiping in Roseville and Greater Sacramento',
    heroSub: 'We replace worn-out water pipe with new copper or PEX, with the permit and inspection included in the plan.',
    hero: { src: work + 'whole-home-pex-repipe-elk-grove.jpeg', width: 1000, height: 750, position: '50% 50%', alt: 'New PEX and copper water lines in an open wall during a whole-home repipe in Elk Grove' },
    intro: 'A repipe replaces the hot and cold water lines inside your house. It makes sense when the pipe itself is failing, so that fixing one leak only moves the problem down the wall.',
    scopeHeading: 'What a repipe includes',
    scope: [
      { h: 'Whole-home repipe', items: ['New hot and cold lines to every fixture', 'Copper or PEX, your choice', 'New shutoff valves at the fixtures', 'Permit, pressure test and inspection'] },
      { h: 'Partial repipe', items: ['Replacing the section that keeps leaking', 'Rerouting a line away from a leak under the slab', 'Swapping galvanized while a remodel has the walls open'] },
      { h: 'Worth doing together', items: ['Main shutoff and pressure regulator', 'Water heater or tankless connections', 'Hot water recirculation line', 'Hose bibs'] },
    ],
    stepsHeading: 'How a repipe runs',
    steps: [
      { t: 'We look at the pipe you have', d: 'We check the material, where it runs and what has already leaked. If a repair is enough, we tell you.' },
      { t: 'Copper or PEX, with a written price', d: 'We explain both for your house and put the price in writing before any wall is opened.' },
      { t: 'New lines go in', d: 'We protect floors and furniture, open the walls only where we need to, and plan the work so you have water again each evening.' },
      { t: 'Test and inspection', d: 'The new pipe is pressure tested and inspected before the openings are closed.' },
      { t: 'Patching and cleanup', d: 'We patch the openings. Matching texture and paint is usually a separate job, and we tell you up front what is included.' },
    ],
    photos: [
      { src: '/images/poly-repipe-cutaway.webp', width: 1536, height: 1024, position: '60% 50%', alt: 'Illustration of a finished home with copper supply lines and drains visible behind the wall and under the floor', caption: 'Illustration: where the water lines run behind the walls' },
      { src: work + 'valve-repair-poly-tech.jpeg', width: 1200, height: 1600, position: '58% 72%', alt: 'Poly Plumbing technician working on valves in an opened wall inside a customer’s home', caption: 'Valve work in an opened wall' },
    ],
    table: {
      heading: 'Which pipe do you have?',
      lede: 'Look where pipe is exposed: at the water heater, under sinks, in the attic or garage. Send us a photo if you’re not sure.',
      columns: ['Pipe', 'What it looks like', 'What usually goes wrong'],
      rows: [
        ['Galvanized steel', 'Dull gray metal with threaded joints. A magnet sticks to it.', 'Rusts from the inside. Weak flow, brown water, leaks at the joints.'],
        ['Copper', 'Orange-brown metal, green where it has reacted.', 'Often lasts for decades, but can develop pinhole leaks that keep coming back.'],
        ['Polybutylene', 'Flexible plastic, usually gray, often stamped PB2110. Made from 1978 to the mid 1990s.', 'Can become brittle and fail without warning.'],
        ['Kitec', 'Orange lines for hot and blue for cold, printed “Kitec”. Sold from the mid 1990s to 2007.', 'The brass fittings corrode, which restricts flow and then leaks.'],
      ],
    },
    factorsHeading: 'What changes the price',
    factorsLede: 'We price a repipe after seeing the house, because the pipe itself is only part of the work.',
    factors: [
      { t: 'Bathrooms and fixtures', d: 'Every sink, shower, toilet and appliance is another pair of lines to run.' },
      { t: 'How we can reach the pipe', d: 'An attic or crawlspace means fewer wall openings than a two-story house on a slab.' },
      { t: 'Copper or PEX', d: 'Copper costs more for both the material and the labor.' },
      { t: 'Repairs to the walls', d: 'Tile, wallpaper and textured walls take more work to close up than plain drywall.' },
    ],
    quotesHeading: 'From a repipe customer',
    quotes: ['vadim', 'andrey'],
    faqs: [
      { q: 'How do I know if I need a repipe or just a repair?', a: 'One leak in otherwise sound pipe is a repair. Repeated leaks, rusty water or weak pressure at several fixtures point to the pipe as a whole. We look first and tell you which one it is.' },
      { q: 'Is copper or PEX better?', a: 'Both are approved and both work well. PEX is flexible, so it needs fewer joints and smaller openings, and it costs less. Copper is rigid, handles sunlight and has a longer track record. We go over what suits your house.' },
      { q: 'Does Poly Plumbing use polybutylene?', a: 'No. Our name has nothing to do with polybutylene, the gray pipe that was discontinued in the 1990s. We install copper and PEX, and we replace polybutylene.' },
      { q: 'How long does a whole-house repipe take?', a: 'Usually a few days, depending on the size of the house and the number of bathrooms. We plan the work so your water is back on each evening.' },
      { q: 'Do I have to move out?', a: 'Usually not. The water is off while we work during the day. We agree on the order of rooms with you beforehand.' },
      { q: 'Does a repipe need a permit?', a: 'Yes, plan on one. We handle the permit and meet the inspector, so there is a record of the work when you sell the house.' },
    ],
    ctaHeading: 'Thinking about a repipe?',
    formService: 'Whole-home repipe',
    related: ['water-heater-installation', 'water-line-replacement', 'remodel-plumbing'],
    guides: ['copper-or-pex-repipe', 'warning-signs-you-need-a-repipe'],
  },
  {
    slug: 'water-heater-installation',
    name: 'Water heater replacement and repair',
    short: 'New tank water heaters, repairs, and the permit and safety parts that go with them.',
    metaTitle: 'Water Heater Replacement in Roseville | Poly Plumbing',
    metaDescription: 'Water heater replacement and repair in Roseville and Greater Sacramento. Tank or tankless, installed to code with the permit handled. Free written estimates.',
    h1: 'Water heater replacement and repair in Roseville and Greater Sacramento',
    heroSub: 'Tank or tankless, sized for your household and installed to code, with a written price first.',
    hero: { src: work + 'dual-tankless-copper-manifold.jpeg', width: 1200, height: 1600, position: '50% 38%', alt: 'Two Navien tankless water heaters with copper piping installed by Poly Plumbing' },
    intro: 'If your water heater is leaking from the tank, it needs replacing. If it has stopped heating, it may only need a part. We check which one it is before we talk about a new unit.',
    scopeHeading: 'What we do',
    scope: [
      { h: 'Replace', items: ['Gas and electric tank water heaters', 'Same-size swaps or a better size', 'Removal of the old tank', 'Moving from tank to tankless'] },
      { h: 'Repair', items: ['No hot water or not enough', 'Pilot, thermostat and heating element faults', 'Leaking valves and connections', 'Flushing and anode replacement'] },
      { h: 'Bring up to code', items: ['Earthquake straps', 'Expansion tank', 'Relief valve and discharge line', 'Venting and gas connection', 'Permit and final inspection'] },
    ],
    stepsHeading: 'How a replacement runs',
    steps: [
      { t: 'Tell us what you have', d: 'A photo of the unit and its label, and where it sits, lets us prepare before we visit.' },
      { t: 'Written price', d: 'You get the unit, the code items and the labor in writing. If a repair is the better value, we say so.' },
      { t: 'Installation', d: 'We drain and remove the old heater, set the new one, and connect water, gas or power, and venting.' },
      { t: 'Test and show you', d: 'We check for leaks, set the temperature and show you the shutoffs.' },
      { t: 'Final inspection', d: 'The city or county checks the finished installation.' },
    ],
    photos: [
      { src: work + 'dual-tankless-install-folsom.jpeg', width: 750, height: 1000, alt: 'Two tankless water heaters installed side by side in Folsom', caption: 'Two tankless units, Folsom' },
      { src: work + 'lincoln-tankless-installed.jpeg', width: 1125, height: 1500, alt: 'Navien tankless water heater with copper water lines and a yellow gas line in Lincoln', caption: 'Relocated tankless unit, Lincoln' },
    ],
    table: {
      heading: 'Tank or tankless?',
      lede: 'Both are good choices. It mostly comes down to how your household uses hot water and what your gas line can support.',
      columns: ['', 'Tank', 'Tankless'],
      rows: [
        ['Cost to install', 'Lower', 'Higher, especially the first time'],
        ['Hot water', 'Limited by the tank, then it reheats', 'Continuous, within the unit’s flow limit'],
        ['Typical life', 'About 8 to 12 years', 'Around 20 years with regular descaling'],
        ['Space', 'A tank on the floor', 'A box on the wall'],
        ['Often also needed', 'Straps, expansion tank', 'Larger gas line, new venting, power outlet'],
      ],
    },
    factorsHeading: 'What changes the price',
    factorsLede: 'The heater is one part of the bill. The rest depends on what is already there.',
    factors: [
      { t: 'Size and type', d: 'A 50-gallon gas tank, an electric tank and a tankless unit are priced very differently.' },
      { t: 'Missing code items', d: 'Older installations often lack an expansion tank, proper straps or a correct relief line.' },
      { t: 'Venting and gas', d: 'A higher-output unit can need new venting or a larger gas line.' },
      { t: 'Where it sits', d: 'A garage swap is simpler than an attic or a tight closet.' },
    ],
    quotesHeading: 'From water heater customers',
    quotes: ['david', 'vadim'],
    faqs: [
      { q: 'Should I repair or replace my water heater?', a: 'Replace it if the tank itself leaks. If the unit is under about eight years old and the fault is a valve, element or thermostat, a repair is usually worth it. Past that age, a big repair rarely pays off.' },
      { q: 'Do I need a permit to replace a water heater?', a: 'Yes. In Roseville, every water heater installation and replacement needs a permit and a final inspection. Sacramento County also lists water heaters as permit work. We handle it.' },
      { q: 'How long does a replacement take?', a: 'A tank swap usually takes a few hours. A first-time tankless installation takes longer because of the gas, water and venting work.' },
      { q: 'What size water heater do I need?', a: 'It depends on how many people live in the house and whether showers, laundry and dishes overlap. We work it out with you instead of copying the old size.' },
      { q: 'My water heater is leaking. What should I do first?', a: 'Turn off the cold water valve above the heater. For gas, turn the control to off. For electric, switch off its breaker. Then call us at (916) 849-9181.' },
    ],
    ctaHeading: 'Need a new water heater?',
    formService: 'Water heater or tankless',
    related: ['tankless-water-heaters', 'repiping', 'emergency-plumbing'],
    guides: ['water-heater-permit-roseville', 'tank-vs-tankless-water-heaters'],
  },
  {
    slug: 'tankless-water-heaters',
    name: 'Tankless water heater installation',
    short: 'New tankless units and tank-to-tankless conversions, including the gas and venting work.',
    metaTitle: 'Tankless Water Heaters in Roseville, CA | Poly Plumbing',
    metaDescription: 'Tankless water heater installation and tank conversions in Roseville, Lincoln, Folsom and Greater Sacramento. Gas, venting and water lines included. Free estimates.',
    h1: 'Tankless water heater installation in Roseville and Greater Sacramento',
    heroSub: 'Hot water that doesn’t run out, from a unit sized for your home and the gas line to support it.',
    hero: { src: work + 'dual-tankless-install-folsom.jpeg', width: 750, height: 1000, position: '50% 40%', alt: 'Two tankless water heaters installed side by side in Folsom by Poly Plumbing' },
    intro: 'Most tankless problems start with the installation: a unit that is too small, a gas line that can’t feed it, or venting done as an afterthought. We work those out before we recommend a model.',
    scopeHeading: 'What we install and service',
    scope: [
      { h: 'Tank to tankless', items: ['Sizing for your fixtures and household', 'Gas line check and upsizing', 'New venting to the outside', 'Water lines and isolation valves', 'Removal of the old tank'] },
      { h: 'Replacing a tankless', items: ['Swapping a failed unit', 'Moving it to a better spot', 'Rerouting water and gas lines', 'Two units for larger homes'] },
      { h: 'Extras and upkeep', items: ['Hot water recirculation', 'Descaling and filter cleaning', 'Error code and ignition faults', 'Leak repair'] },
    ],
    stepsHeading: 'How a conversion runs',
    steps: [
      { t: 'We count the fixtures', d: 'Showers and taps that run at the same time decide the size, along with how cold the incoming water gets in winter.' },
      { t: 'We check gas and venting', d: 'A tankless unit burns more gas at once than a tank. We confirm the meter and line can supply it.' },
      { t: 'Written price', d: 'You see the unit, gas, venting and labor in one written price before deciding.' },
      { t: 'Installation', d: 'We remove the tank, mount the unit, run the lines and fit valves that make yearly service easy.' },
      { t: 'Start-up and inspection', d: 'We test flow and temperature, show you the controls, and finish with the inspection.' },
    ],
    photos: [
      { src: work + 'lincoln-tankless-reroute.jpeg', width: 1500, height: 1125, alt: 'Rerouted copper water and gas lines in an open wall in Lincoln', caption: 'Rerouted water and gas lines, Lincoln' },
      { src: work + 'dual-tankless-copper-manifold.jpeg', width: 1200, height: 1600, alt: 'Two Navien tankless water heaters with a copper manifold', caption: 'Two Navien units on a copper manifold' },
    ],
    table: {
      heading: 'Is tankless right for your home?',
      lede: 'It suits some homes better than others. Here is how we think about it.',
      columns: ['A good fit when', 'Think twice when'],
      rows: [
        ['You run out of hot water in the morning', 'You plan to move soon and only need hot water back today'],
        ['Your tank is near the end of its life', 'The house has no gas and limited electrical capacity'],
        ['You want the floor space back', 'You don’t want yearly descaling'],
        ['You are remodeling and walls are open', 'The gas line would need to be replaced across the whole house'],
      ],
    },
    factorsHeading: 'What changes the price',
    factorsLede: 'Replacing a tankless unit with another is simple. The first conversion from a tank is where costs vary.',
    factors: [
      { t: 'Gas line', d: 'If the existing pipe is too small, a larger line has to run from the meter or a branch closer to it.' },
      { t: 'Venting', d: 'An outside wall nearby is easy. A long run through the roof takes more work.' },
      { t: 'Location', d: 'Moving the heater means moving water, gas and power with it.' },
      { t: 'Recirculation', d: 'Faster hot water at distant bathrooms needs a pump and sometimes a return line.' },
    ],
    quotesHeading: 'From tankless customers',
    quotes: ['david', 'vadim'],
    faqs: [
      { q: 'Is a tankless water heater worth it?', a: 'It is if you often run out of hot water, plan to stay in the house, or want the space back. ENERGY STAR puts tankless life expectancy at about 20 years, longer than a typical tank. If you only want the lowest cost today, a tank is the better choice.' },
      { q: 'Can any tank be converted to tankless?', a: 'Most gas tanks can. We need enough gas supply, a route for the vent and a power outlet nearby. We check all three before quoting.' },
      { q: 'Which brand do you install?', a: 'We install Navien often, and other leading brands too. Tell us if you already have one in mind.' },
      { q: 'Will I get hot water instantly?', a: 'Not by itself. The water still has to travel from the unit to the tap. If that wait bothers you, a recirculation system solves it.' },
      { q: 'How often does a tankless unit need service?', a: 'Plan on descaling about once a year. Our area has mineral content in the water that builds up inside the heat exchanger.' },
      { q: 'How long does installation take?', a: 'Replacing an existing tankless can take a few hours. A full conversion from a tank usually takes most of a day.' },
    ],
    ctaHeading: 'Considering tankless?',
    formService: 'Water heater or tankless',
    related: ['water-heater-installation', 'repiping', 'remodel-plumbing'],
    guides: ['tank-vs-tankless-water-heaters', 'water-heater-permit-roseville'],
    projects: [{ name: 'Tankless installation in Lincoln', text: 'A finished job, start to end.', href: '/services/tankless-water-heater-installation-lincoln/' }],
  },
  {
    slug: 'sewer-line-repair',
    name: 'Sewer line replacement',
    short: 'Broken, bellied or root-damaged sewer laterals dug up and replaced.',
    metaTitle: 'Sewer Line Replacement in Roseville | Poly Plumbing',
    metaDescription: 'Sewer line repair and replacement in Roseville and Greater Sacramento for broken, sunken or root-damaged pipe. Permit and inspection handled. Free written estimates.',
    h1: 'Sewer line replacement in Roseville and Greater Sacramento',
    heroSub: 'When the pipe between your house and the street is broken, we replace the bad section or the whole line.',
    hero: { src: work + 'sewer-line-replacement-sacramento.jpeg', width: 750, height: 1000, position: '50% 55%', alt: 'New underground drain and sewer piping laid in open trenches in Sacramento by Poly Plumbing' },
    intro: 'We repair and replace sewer pipe. We don’t clear or snake drains, so if you have a one-time clog, a drain cleaning company is the right first call. If the clog keeps coming back, the pipe may be the problem, and that is our work.',
    scopeHeading: 'What we do',
    scope: [
      { h: 'Replace', items: ['The full line from the house to the public connection', 'A single broken or sunken section', 'Old clay, cast iron and tar-paper pipe', 'New cleanouts for easy access'] },
      { h: 'Connect', items: ['New sewer connections for ADUs and additions', 'Tie-ins for new bathrooms', 'Under-slab drain lines during a remodel'] },
      { h: 'Handle', items: ['Marking of underground lines before digging', 'Permit and inspection', 'Trenching, bedding and backfill'] },
    ],
    stepsHeading: 'How a replacement runs',
    steps: [
      { t: 'Find out what is wrong', d: 'If you already have a camera video or a report from a drain company, send it. We look at the evidence before recommending any digging.' },
      { t: 'Repair or replace, in writing', d: 'We explain whether one section will do or the whole line should go, and price it in writing.' },
      { t: 'Permit and utility marking', d: 'We arrange the permit and have underground lines marked before the first shovel.' },
      { t: 'New pipe', d: 'We dig, remove the bad pipe, and lay the new line on a firm bed at the correct slope.' },
      { t: 'Inspection, then backfill', d: 'The line is tested and inspected while it is still visible. Then we fill and compact the trench.' },
    ],
    photos: [],
    table: {
      heading: 'Who is responsible for the sewer line?',
      lede: 'It depends on who runs the public sewer at your address. Before you pay anyone, call them and ask whether the problem is on their side.',
      columns: ['Where you live', 'Your part', 'Who to call first'],
      rows: [
        ['Roseville', 'The line from the building all the way to the city main', 'City of Roseville, (916) 774-5750, day or night'],
        ['Rocklin, Loomis and part of Granite Bay', 'The upper lateral, generally the part on your property', 'South Placer Municipal Utility District, (916) 786-8555'],
        ['Areas served by SacSewer', 'The upper lateral, from the house to the connection point', 'SacSewer'],
      ],
    },
    factorsHeading: 'What changes the price',
    factorsLede: 'Length matters less than most people expect. Depth and what is on top matter more.',
    factors: [
      { t: 'Depth', d: 'Deeper trenches take more digging and need shoring to be safe.' },
      { t: 'What is on top', d: 'Lawn is simple. Driveways, patios and mature trees are not.' },
      { t: 'How much is bad', d: 'One broken joint costs far less than a line that has failed along its length.' },
      { t: 'Work near the street', d: 'Digging in the sidewalk or road can need another permit and traffic control.' },
    ],
    quotesHeading: 'From an underground job',
    quotes: ['john'],
    faqs: [
      { q: 'Do you snake or clean drains?', a: 'No. We focus on repairing and replacing pipe. For a simple clog, call a drain cleaning company. If they find a broken or sunken pipe, ask for the video and send it to us.' },
      { q: 'How do I know my sewer line is broken?', a: 'Common signs are several drains backing up at once, clogs that return within weeks, a sewage smell outside, or a wet or sunken strip in the yard. A camera inspection confirms it.' },
      { q: 'Can you replace only part of the line?', a: 'Often, yes, if the rest of the pipe is sound. If the whole line is old clay with roots at every joint, replacing one section usually only delays the next dig.' },
      { q: 'Does sewer work need a permit?', a: 'Yes. Sacramento County lists new and replacement sewer lines as permit work, and cities in the area have their own process. We arrange it.' },
      { q: 'Will homeowners insurance pay?', a: 'Many standard policies don’t cover wear, roots or age, but some include an add-on for service lines. Check with your insurer before work starts. We can give you a written description of the damage.' },
    ],
    ctaHeading: 'Think your sewer line is broken?',
    formService: 'Water or sewer line',
    related: ['water-line-replacement', 'new-construction-adu-plumbing', 'repiping'],
    guides: ['who-is-responsible-for-the-sewer-line'],
  },
  {
    slug: 'water-line-replacement',
    name: 'Water service line replacement',
    short: 'The buried pipe between the water meter and your house, repaired or replaced.',
    metaTitle: 'Main Water Line Replacement, Roseville | Poly Plumbing',
    metaDescription: 'Main water line repair and replacement in Roseville, Lincoln and Greater Sacramento. Leaks between the meter and the house found and fixed. Free written estimates.',
    h1: 'Main water line replacement in Roseville and Greater Sacramento',
    heroSub: 'We repair and replace the buried pipe that brings water from the meter to your house.',
    hero: { src: work + 'water-service-line-rancho-cordova.jpeg', width: 750, height: 1000, position: '50% 48%', alt: 'New water service piping with shutoff valves installed by Poly Plumbing in Rancho Cordova' },
    intro: 'Homeowners usually own the water line from the meter to the house. When it leaks, the water goes into the ground and onto your bill, so it is worth finding quickly.',
    scopeHeading: 'What we do',
    scope: [
      { h: 'Replace', items: ['Full line from the meter to the house', 'Old galvanized or failing plastic pipe', 'Larger lines for homes with low flow'] },
      { h: 'Repair', items: ['A single leak in sound pipe', 'Leaking main shutoff valves', 'Pressure regulators', 'Connections where the line enters the house'] },
      { h: 'Install', items: ['New service for ADUs and new homes', 'Backflow assemblies', 'Hose bibs and yard shutoffs'] },
    ],
    stepsHeading: 'How a replacement runs',
    steps: [
      { t: 'Confirm the leak', d: 'We check the meter and the main shutoff to find out whether the leak is in the yard or in the house.' },
      { t: 'Written price', d: 'You see whether a repair is enough or a new line is the better value, with the price for each.' },
      { t: 'Permit and utility marking', d: 'We arrange the permit and have underground lines marked before digging.' },
      { t: 'New line', d: 'We lay the new pipe, connect it at the meter and the house, and fit a working shutoff.' },
      { t: 'Test, inspect, backfill', d: 'The line is tested and inspected before the trench is filled. Your water is off only for the changeover where the layout allows it.' },
    ],
    photos: [
      { src: work + 'lincoln-water-line-split-pipe.jpeg', width: 1100, height: 1357, alt: 'Split blue water service pipe lying in a flooded trench in Lincoln', position: '45% 60%', caption: 'Before: the old service line had split underground, Lincoln' },
      { src: work + 'lincoln-water-line-finished.jpeg', width: 1100, height: 1255, alt: 'New copper riser with pressure regulator, shutoff valves and hose bib beside a stone wall', position: '40% 40%', caption: 'After: new riser, regulator and shutoffs, same job' },
    ],
    table: {
      heading: 'Check for a leak in five minutes',
      lede: 'You can do this before you call anyone.',
      columns: ['Step', 'What to look for'],
      rows: [
        ['Turn off every tap and appliance that uses water', 'Nothing should be running, including irrigation'],
        ['Look at the water meter', 'If the small dial or number still moves, water is leaking somewhere'],
        ['Close the main shutoff at the house and look again', 'Still moving: the leak is in the buried line. Stopped: it is inside the house'],
      ],
    },
    factorsHeading: 'What changes the price',
    factorsLede: 'Every yard is different, so we look before quoting.',
    factors: [
      { t: 'Distance', d: 'A meter at the sidewalk near the house is a short run. A deep lot is not.' },
      { t: 'What is on top', d: 'Concrete, landscaping and tree roots add time.' },
      { t: 'Pipe size', d: 'Larger homes and ADUs can need a bigger line for good pressure.' },
      { t: 'Where it enters', d: 'Lines that run under a slab or garage may be better rerouted.' },
    ],
    quotesHeading: 'From a water line customer',
    quotes: ['john'],
    faqs: [
      { q: 'Who owns the water line from the meter to the house?', a: 'Usually the homeowner. The water provider normally looks after the main in the street and the meter. Your provider can confirm where its part ends at your address.' },
      { q: 'What are the signs of a leaking water line?', a: 'A water bill that jumps for no reason, a wet or unusually green patch between the meter and the house, low pressure at every tap, or the sound of running water when everything is off.' },
      { q: 'Should I repair one leak or replace the whole line?', a: 'If the pipe is sound and the leak has a clear cause, a repair is fine. If the line is old galvanized or has leaked before, a new line is usually the better value.' },
      { q: 'How long does it take to replace a main water line?', a: 'It depends on the length, the depth and what is on top. A recent Lincoln job, about 30 feet including a cut through the walkway, took us two days.' },
      { q: 'Does replacing a water line need a permit?', a: 'Plan on one. Sacramento County lists water service as permit work, and cities have their own rules. We arrange it.' },
      { q: 'Can low pressure be something else?', a: 'Yes. A failing pressure regulator or old galvanized pipe inside the house can cause it too. We check those before recommending a new line.' },
    ],
    ctaHeading: 'Water line leaking?',
    formService: 'Water or sewer line',
    related: ['repiping', 'sewer-line-repair', 'emergency-plumbing'],
    guides: ['what-to-do-when-a-pipe-bursts'],
    projects: [{ name: 'A burst water line in Lincoln, replaced', text: 'About 30 feet in two days, shown in photos from the split pipe to the patched walkway.', href: '/projects/lincoln-water-line-replacement/' }],
  },
  {
    slug: 'new-construction-adu-plumbing',
    name: 'New construction and ADU plumbing',
    short: 'Rough and finish plumbing for custom homes, additions and ADUs.',
    metaTitle: 'New Construction & ADU Plumber in Roseville | Poly Plumbing',
    metaDescription: 'Plumbing contractor for custom homes, additions and ADUs in Roseville, Rocklin and Greater Sacramento. Underground, rough-in and finish. Send plans for a bid.',
    h1: 'Plumbing for new homes, additions and ADUs in Greater Sacramento',
    heroSub: 'Underground, rough-in and finish plumbing for builders and homeowners, priced from your plans.',
    hero: { src: work + 'new-construction-rough-in-rocklin.jpeg', width: 750, height: 1000, position: '50% 45%', alt: 'Plumbing rough-in through open framing in a new home in Rocklin by Poly Plumbing' },
    intro: 'We take the plumbing from the first trench to the last faucet, and we work to the builder’s schedule. Homeowners building an ADU or addition can hire us directly.',
    scopeHeading: 'What we do on a build',
    scope: [
      { h: 'Underground', items: ['Drain and waste lines before the slab', 'Water service from the meter', 'Sewer connection', 'Sleeves and stub-outs from the plans'] },
      { h: 'Rough-in', items: ['Hot and cold water lines', 'Drains and vents', 'Gas lines', 'Tub, shower and valve setting', 'Tests for inspection'] },
      { h: 'Finish', items: ['Fixtures, faucets and trim', 'Water heaters and tankless', 'Dishwashers and disposals', 'Final checks and punch list'] },
    ],
    stepsHeading: 'How we work with a build',
    steps: [
      { t: 'Send the plans', d: 'Plans, fixture list and target dates are enough for a first look. We ask about anything that is unclear.' },
      { t: 'Written bid', d: 'Our bid says what is included and what isn’t, so it can be compared line by line.' },
      { t: 'Underground and rough-in', d: 'We schedule around framing, HVAC and electrical, and have the work ready for each inspection.' },
      { t: 'Finish', d: 'We return after tile, cabinets and paint to set the fixtures.' },
      { t: 'Final inspection', d: 'We deal with any plumbing corrections and finish the punch list.' },
    ],
    photos: [
      { src: work + 'sewer-line-replacement-sacramento.jpeg', width: 750, height: 1000, alt: 'Underground drain piping laid in trenches before the slab is poured', caption: 'Underground drain lines before the slab, Sacramento' },
      { src: work + 'shower-valve-install-elk-grove.jpeg', width: 750, height: 1000, alt: 'Copper shower valve set in framing in Elk Grove', caption: 'Shower valve set in the framing, Elk Grove' },
    ],
    table: {
      heading: 'Planning an ADU? Settle these early',
      lede: 'These four questions affect the plumbing price more than the fixtures do.',
      columns: ['Question', 'Why it matters'],
      rows: [
        ['Where will the ADU connect to the sewer?', 'The existing line has to be deep enough for the new one to drain by gravity'],
        ['Is your water service large enough?', 'A second kitchen and bathroom can call for a larger line or meter'],
        ['Will it have its own water heater?', 'A small tankless or electric unit saves space, but needs gas or power planned in'],
        ['Slab or raised floor?', 'Drains under a slab must be finished and inspected before the concrete is poured'],
      ],
    },
    factorsHeading: 'What we need for a bid',
    factorsLede: 'The more of this you have, the more exact our price will be.',
    factors: [
      { t: 'Plans', d: 'Floor plans with fixture locations. Plumbing drawings if you have them.' },
      { t: 'Fixture list', d: 'Or the level you have in mind, if the exact models aren’t chosen yet.' },
      { t: 'Site details', d: 'Where the sewer, water meter and gas meter are.' },
      { t: 'Schedule', d: 'When you expect to trench, frame and finish.' },
    ],
    quotesHeading: 'What customers say about our rough-in work',
    quotes: ['yev', 'timothy'],
    faqs: [
      { q: 'Do you work directly for homeowners or only for builders?', a: 'Both. We bid to general contractors, and we work directly for owner-builders and homeowners adding an ADU.' },
      { q: 'Can you plumb a garage conversion?', a: 'Yes. The main question is how the new bathroom or kitchen will reach the sewer, since the garage slab usually has to be cut.' },
      { q: 'Can the ADU share the main house’s sewer line?', a: 'Often it can, if the existing line is in good shape, large enough and deep enough. Your building department has the final word.' },
      { q: 'Do you handle permits?', a: 'On a full build, the plumbing is normally part of the main building permit. We provide what is needed for our part and have the work ready for each inspection.' },
      { q: 'Are you licensed for this work?', a: 'Yes. Poly Plumbing Inc. holds a California C-36 plumbing contractor license, CSLB #1145700, and is insured.' },
    ],
    ctaHeading: 'Building something?',
    formService: 'New construction, addition or ADU',
    related: ['remodel-plumbing', 'water-line-replacement', 'sewer-line-repair'],
    guides: ['bathroom-remodel-plumbing-checklist', 'who-is-responsible-for-the-sewer-line'],
  },
  {
    slug: 'emergency-plumbing',
    name: 'Emergency plumbing',
    short: 'Burst pipes, active leaks and failed water heaters. Shut the water off, then call.',
    metaTitle: 'Emergency Plumber in Roseville & Sacramento | Poly Plumbing',
    metaDescription: 'Burst pipe, active leak or failed water heater in Roseville or Greater Sacramento? See how to shut off the water, then call Poly Plumbing at (916) 849-9181.',
    h1: 'Emergency plumber in Roseville and Greater Sacramento',
    heroSub: 'Water where it shouldn’t be? Shut off the main valve first, then call us at (916) 849-9181.',
    hero: { src: work + 'valve-repair-poly-tech.jpeg', width: 1200, height: 1600, position: '58% 60%', alt: 'Poly Plumbing technician replacing valves in an opened wall inside a customer’s home' },
    intro: 'We fix burst and leaking pipes, broken water lines and failed water heaters. When you call, tell us your address, whether the water is off, and what you can see. We will tell you honestly how soon we can be there.',
    scopeHeading: 'What we can help with',
    scope: [
      { h: 'Water coming out', items: ['Burst or split pipes', 'Leaks in walls, ceilings and floors', 'Failed shutoff valves', 'Broken supply lines to fixtures'] },
      { h: 'No water', items: ['Broken line between meter and house', 'Main shutoff stuck or failed', 'Sudden loss of pressure'] },
      { h: 'No hot water', items: ['Leaking tank', 'Tankless unit that won’t start', 'Failed valves and connections'] },
    ],
    stepsHeading: 'What to do right now',
    steps: [
      { t: 'Shut off the water', d: 'The main valve is usually where the water line enters the house, often near a front hose bib or in the garage. Turn a round handle clockwise, or a lever a quarter turn.' },
      { t: 'Turn off the water heater', d: 'If a hot line has burst, set a gas heater to off, or switch off the breaker for an electric one.' },
      { t: 'Open a low tap', d: 'An open faucet at the lowest point drains what is left in the pipes.' },
      { t: 'Keep clear of electricity', d: 'If water is near outlets or the panel, stay out and leave the power to an electrician or the utility.' },
      { t: 'Call us and take photos', d: 'Photos help us bring the right parts, and your insurer will ask for them.' },
    ],
    photos: [
      { src: '/images/services/burst-water-pipe.jpg', width: 1000, height: 667, alt: 'Water spraying from a burst pipe', caption: 'A burst line keeps running until the main valve is closed' },
    ],
    factorsHeading: 'Who to call for what',
    factorsLede: 'Not every emergency is a plumber’s job. This can save you time.',
    factors: [
      { t: 'You smell gas', d: 'Leave the house, then call 911 and PG&E. Don’t use switches or phones inside.' },
      { t: 'Sewage backing up', d: 'Call your sewer provider first. In Roseville that is (916) 774-5750, day or night.' },
      { t: 'One clogged drain', d: 'Call a drain cleaning company. We don’t snake drains.' },
      { t: 'Burst pipe or leak', d: 'Shut off the water and call us at (916) 849-9181.' },
    ],
    quotesHeading: 'What customers say',
    quotes: ['andrey', 'eli'],
    faqs: [
      { q: 'When can I reach you?', a: 'We are open Monday to Saturday, 7am to 7pm. Outside those hours, shut off the water, then call (916) 849-9181 and leave your name, address and what happened.' },
      { q: 'How fast can you get here?', a: 'It depends on where you are and what we are working on. We give you an honest time on the phone instead of a promise we may not keep.' },
      { q: 'Where is my main water shutoff?', a: 'Usually on the outside wall where the water line enters the house, or in the garage. If it won’t turn, there is another valve at the water meter near the street. Your water provider can help with that one.' },
      { q: 'Does insurance cover a burst pipe?', a: 'Many homeowners policies cover sudden water damage but not the worn-out pipe itself. Take photos, keep receipts and call your insurer early.' },
      { q: 'Can a leak wait until morning?', a: 'If the main valve stops the water, usually yes. If water still runs with the main closed, call your water provider to shut it off at the street.' },
    ],
    ctaHeading: 'Not urgent? Send the details',
    formService: 'Repair or something else',
    related: ['water-heater-installation', 'water-line-replacement', 'repiping'],
    guides: ['what-to-do-when-a-pipe-bursts'],
  },
];

/** Smaller jobs we do that don't have their own page. */
export const repairs = [
  'Leaks in walls, ceilings and under sinks',
  'Shower valves and shutoff valves',
  'Faucets, toilets and disposals',
  'Pressure regulators',
  'Hose bibs',
  'Gas lines for ranges, dryers and barbecues',
];

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
