// ─────────────────────────────────────────────────────────────
// EVERY SERVICE, by group, for the directory on /services/ and llms.txt.
// It matches the 39 services on the Google Business Profile (2026-12-26), so
// change both together. No drain clearing.
//
// `href` goes to the page or section that answers it. An entry without one is
// answered right here, so write it out in full. When there are real photos and
// details for one of these, give it a page in services.ts and add the href.
//
// `confirm` marks what Max still has to confirm Poly offers. It is a reminder
// for us and does not show on the site.
// ─────────────────────────────────────────────────────────────
export interface ListedService { name: string; text: string; href?: string; confirm?: string; }
export interface ServiceGroup { id: string; name: string; items: ListedService[]; }

const s = (slug: string, anchor = '') => `/services/${slug}/${anchor && `#${anchor}`}`;
const fixtures = 'fixture-installation-repair';

export const serviceGroups: ServiceGroup[] = [
  { id: 'water-lines', name: 'Repiping and water lines', items: [
    { name: 'Whole-house repiping', text: 'Failing water pipe replaced with copper or PEX.', href: s('repiping') },
    { name: 'Main water line replacement', text: 'A new line from the meter to your house.', href: s('water-line-replacement') },
    { name: 'Main water line repair', text: 'Leaks and breaks in the buried line.', href: s('water-line-replacement') },
    { name: 'Water line installation', text: 'New lines for additions, ADUs and outbuildings.', href: s('water-line-replacement') },
  ] },
  { id: 'water-heaters', name: 'Water heaters', items: [
    { name: 'Tankless water heater installation', text: 'New units, replacements and tank conversions.', href: s('tankless-water-heaters') },
    { name: 'Tankless water heater repair', text: 'Error codes, ignition faults and uneven heat.', href: s('tankless-water-heaters'), confirm: 'Repairs tankless units, not only installs them' },
    { name: 'Water heater installation', text: 'Gas and electric tanks, sized and installed to code.', href: s('water-heater-installation') },
    { name: 'Water heater repair', text: 'No hot water, leaks, noise and pilot problems.', href: s('water-heater-installation') },
  ] },
  { id: 'remodels', name: 'Remodels and new construction', items: [
    { name: 'Bathroom remodel plumbing', text: 'Showers, tubs, toilets and sinks, moved or new.', href: s('remodel-plumbing') },
    { name: 'Kitchen and whole-home remodel plumbing', text: 'Water, waste and gas lines moved or added.', href: s('remodel-plumbing') },
    { name: 'Custom home plumbing', text: 'Underground through final fixtures, from your plans.', href: s('new-construction-adu-plumbing') },
    { name: 'New construction plumbing', text: 'Each phase ready for inspection, on the builder’s schedule.', href: s('new-construction-adu-plumbing') },
    { name: 'ADU and addition plumbing', text: 'Garage conversions, backyard units and extra rooms.', href: s('new-construction-adu-plumbing') },
    { name: 'Rough-in plumbing', text: 'Water, waste, vent and gas piping before the walls close.', href: s('remodel-plumbing') },
    { name: 'Finish plumbing', text: 'Fixtures and appliances set once the surfaces are done.', href: s('remodel-plumbing') },
  ] },
  { id: 'sewer-gas', name: 'Sewer and gas lines', items: [
    { name: 'Sewer line replacement', text: 'Collapsed, corroded or root-damaged lines.', href: s('sewer-line-repair') },
    { name: 'Sewer repair', text: 'One bad section, when the rest is sound.', href: s('sewer-line-repair') },
    { name: 'Gas line installation', text: 'For ranges, water heaters, fireplaces and barbecues.', href: s('gas-line-installation-repair') },
    { name: 'Gas line repair', text: 'Leaking or damaged pipe on your side of the meter.', href: s('gas-line-installation-repair') },
  ] },
  { id: 'repairs', name: 'Repairs and inspections', items: [
    { name: 'Leak repair', text: 'Pipes, fittings, valves and connections.', href: s('leak-and-pipe-repair') },
    { name: 'Leak detection', text: 'Finding the source behind walls and under floors.', href: s('leak-and-pipe-repair'), confirm: 'Has the equipment to find hidden leaks' },
    { name: 'Pipe repair', text: 'Burst, frozen or corroded sections replaced.', href: s('leak-and-pipe-repair') },
    { name: 'Emergency plumbing', text: 'What to shut off first, and how to reach us.', href: s('emergency-plumbing'), confirm: 'Wants these calls and can answer them' },
    { name: 'Outdoor plumbing repair', text: 'We repair outdoor water lines, hose bibs, shutoff valves and yard piping, then check that the pressure is back. We don’t repair sprinkler systems.', confirm: 'Wants outdoor work' },
    { name: 'Plumbing inspection', text: 'A visual check of the pipes we can reach, plus fixtures, shutoffs, water pressure and the water heater. It is useful before you buy a home, start a remodel or choose between repairs and a repipe.', confirm: 'Offers this as its own visit' },
  ] },
  { id: 'fixtures', name: 'Fixtures', items: [
    { name: 'Shower installation', text: 'Valves, pans, heads and trim.', href: s(fixtures, 'showers') },
    { name: 'Shower repair', text: 'Leaks, low pressure and temperature swings.', href: s(fixtures, 'showers') },
    { name: 'Bathtub installation', text: 'Standard, soaking and freestanding.', href: s(fixtures, 'bathtubs') },
    { name: 'Toilet installation', text: 'Old one out, new one set level and sealed.', href: s(fixtures, 'toilets') },
    { name: 'Toilet repair', text: 'Running, leaking, loose or weak flush.', href: s(fixtures, 'toilets') },
    { name: 'Faucet installation', text: 'Including one you already bought.', href: s(fixtures, 'faucets') },
    { name: 'Faucet repair', text: 'Drips, loose handles and low flow.', href: s(fixtures, 'faucets') },
    { name: 'Garbage disposal installation', text: 'New and replacement units.', href: s(fixtures, 'disposals') },
    { name: 'Garbage disposal repair', text: 'Leaks, humming and tripping.', href: s(fixtures, 'disposals') },
    { name: 'Dishwasher installation', text: 'Water and waste connected and tested.', href: s(fixtures, 'dishwashers') },
    { name: 'Utility sink installation', text: 'Laundry rooms, garages and workshops.', href: s(fixtures, 'utility-sinks') },
    { name: 'Hose bib installation', text: 'New or replacement outdoor faucets.', href: s(fixtures, 'hose-bibs') },
  ] },
  { id: 'commercial', name: 'Commercial and water quality', items: [
    { name: 'Commercial plumbing', text: 'Repairs, replacements and new installations for offices, shops and other commercial properties, including rough-in for tenant improvements. We agree on hours with you first, so your business can keep running.' },
    { name: 'Water filtration installation', text: 'We connect filtration and treatment systems to your existing plumbing. Tell us what you want to improve, such as taste or hardness, and we will look at where the equipment can sit and be serviced.' },
  ] },
];

export const serviceCount = serviceGroups.reduce((n, g) => n + g.items.length, 0);
