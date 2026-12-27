// ─────────────────────────────────────────────────────────────
// Guides at /blog/. Each one answers a real homeowner question in the first
// paragraph, then explains it. Local rules carry a link to the agency that
// sets them. No invented numbers, prices or job stories.
// ─────────────────────────────────────────────────────────────
export interface Section {
  h: string;
  p?: string[]; // may contain links
  list?: string[];
  table?: { columns: string[]; rows: string[][] };
}
export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  category: string;
  excerpt: string;
  published: string; // ISO date
  updated?: string;
  image: string;
  imageAlt: string;
  imageSize: [number, number];
  answer: string; // the short answer, shown first
  sections: Section[];
  sources?: { label: string; href: string }[];
  service: string; // slug of the matching service page
}

export const articles: Article[] = [
  {
    slug: 'how-to-compare-plumbing-estimates',
    title: 'How to compare plumbing estimates',
    metaTitle: 'How to Compare Plumbing Estimates | Poly Plumbing',
    category: 'Hiring a plumber',
    excerpt: 'Three prices for the same repipe or water line can be far apart. Here is how to see what each one leaves out before you choose.',
    published: '2026-12-27',
    image: '/images/work/valve-repair-poly-tech.jpeg',
    imageAlt: 'Poly Plumbing technician working on valves in an opened wall',
    imageSize: [1200, 1600],
    answer: 'Compare what is included before you compare the totals. Check that each estimate covers the same work, the permit, closing up walls or trenches, and a written warranty. Then look up each license. The lowest number is often the one with the most left out.',
    sections: [
      { h: 'Put these side by side', p: ['Ask each plumber the same questions. If an answer isn’t on the estimate, ask for it in writing.'], table: { columns: ['Question', 'Why it changes the price'], rows: [
        ['What exactly is being replaced?', 'One section of pipe and the whole line are different jobs, even if both are called a repipe or a new water line'],
        ['Which material and brand?', 'Copper costs more than PEX, and water heaters vary a lot by size and model'],
        ['Is the permit included, and who meets the inspector?', 'A price without the permit isn’t the full price'],
        ['Who closes the walls, the trench or the concrete?', 'Patching is easy to leave out and expensive to add later'],
        ['What could cost extra?', 'A careful estimate names the unknowns, such as pipe under a slab'],
        ['What does the warranty cover, and for how long?', 'Workmanship and the manufacturer’s parts are two separate warranties'],
      ] } },
      { h: 'Check the license first', p: [
        'Anyone can print a license number. Look it up on the <a href="https://www.cslb.ca.gov/">Contractors State License Board website</a> and make sure the name matches and the license is active. Plumbing contractors hold a C-36 license.',
        'Ask about insurance too. A contractor with employees must carry workers’ compensation insurance.',
      ] },
      { h: 'Know the rule on deposits', p: ['For home improvement work in California, the down payment can’t be more than $1,000 or 10 percent of the contract price, whichever is less. After that, payments shouldn’t get ahead of the work that has been done. If someone asks for half up front, that is your answer.'] },
      { h: 'Notice how they looked at the job', list: [
        'Did they inspect the meter, the pipe or the crawlspace, or price it from the doorway?',
        'Did they explain what they found in words you understood?',
        'Did they tell you when a smaller repair would do?',
        'Can they show you a finished job like yours?',
      ], p: ['The state license board suggests getting at least three written bids, and not taking the lowest one automatically.'] },
      { h: 'How ours works', p: ['We look at the job, explain what we found and give you a free written price. If you have other estimates, have them with you and we will go through the differences.'] },
    ],
    sources: [
      { label: 'Contractors State License Board: finding the right contractor', href: 'https://www.cslb.ca.gov/consumers/hire_a_contractor/finding_the_right_contractor.aspx' },
      { label: 'Contractors State License Board: home improvement contracts', href: 'https://www.cslb.ca.gov/Consumers/Hire_A_Contractor/Home_Improvement_Contracts/What_Is_A_Contract.aspx' },
    ],
    service: 'repiping',
  },
  {
    slug: 'water-heater-permit-roseville',
    title: 'Do you need a permit to replace a water heater in Roseville?',
    metaTitle: 'Water Heater Permits in Roseville, CA | Poly Plumbing',
    category: 'Water heaters',
    excerpt: 'Yes, and a final inspection too. Here is what the inspector looks for and what to ask your plumber.',
    published: '2026-12-27',
    image: '/images/work/lincoln-tankless-installed.jpeg',
    imageAlt: 'Tankless water heater with copper water lines and a yellow gas line, installed by Poly Plumbing',
    imageSize: [1125, 1500],
    answer: 'Yes. The City of Roseville says all water heater installations and replacements need a permit and a final inspection. That includes a same-size swap in the same spot.',
    sections: [
      { h: 'What the inspector checks', p: ['Roseville’s handout for gas water heaters covers these points:'], list: [
        'At least two earthquake straps, one in the top third of the tank and one in the bottom third, with the lower strap at least 4 inches above the controls.',
        'An expansion tank or another approved device that controls pressure.',
        'A temperature and pressure relief valve with a drain line that ends outside, 6 to 24 inches above the ground, pointing down.',
        'Venting that carries all exhaust outdoors.',
        'In a garage, burners and ignition sources at least 18 inches off the floor, and protection from cars where needed.',
      ] },
      { h: 'Why it is worth doing properly', p: ['A gas water heater combines gas, exhaust and pressure in one appliance. The inspection is a second pair of eyes on all three. It also leaves a record, which helps when you sell the house or make an insurance claim.'] },
      { h: 'Outside Roseville', p: ['Sacramento County, which covers Antelope and other unincorporated areas, also lists water heaters as permit work. The City of Lincoln accepts online applications for them. If you live somewhere else, your building department can tell you in one phone call.'] },
      { h: 'What to ask your plumber', list: ['Is the permit included in the price?', 'Who meets the inspector?', 'Which code items does my current setup lack?', 'What is your license number?'], p: ['If someone offers to skip the permit to save you money, you are the one left with the risk.'] },
    ],
    sources: [
      { label: 'City of Roseville: gas-fired residential water heaters (PDF)', href: 'https://www.roseville.ca.gov/Documents/Development%20Services/Applications%20Forms%20and%20Handouts/Building/Handouts/2025_Gas%20Fired%20Residential%20Water%20Heaters.pdf' },
      { label: 'Sacramento County: building permit questions', href: 'https://development.saccounty.gov/us/en/building-permits-inspection/frequently-asked-questions.html' },
      { label: 'City of Lincoln: over-the-counter permits (PDF)', href: 'https://www.lincolnca.gov/media/gmeogyk3/otcpermitshandout.pdf' },
    ],
    service: 'water-heater-installation',
  },
  {
    slug: 'who-is-responsible-for-the-sewer-line',
    title: 'Who is responsible for the sewer line: you or the city?',
    metaTitle: 'Who Is Responsible for the Sewer Line? | Poly Plumbing',
    category: 'Sewer and water lines',
    excerpt: 'It depends on your address. What Roseville, Rocklin and SacSewer each say, and who to call first.',
    published: '2026-12-27',
    image: '/images/work/sewer-line-replacement-sacramento.jpeg',
    imageAlt: 'Underground drain and sewer piping laid in open trenches in Sacramento',
    imageSize: [750, 1000],
    answer: 'You are generally responsible for the pipe that runs from your house across your property. How far that goes toward the street depends on who runs the public sewer. In Roseville it is the whole line to the city main. Where SacSewer serves you, your part ends at the connection to its lower lateral.',
    sections: [
      { h: 'Two words that help', p: ['The pipe from your house to the public sewer is called the lateral. Some agencies split it in two: the upper lateral from the house, and the lower lateral near the street.'] },
      { h: 'By area', table: { columns: ['Area', 'Yours', 'Theirs'], rows: [
        ['Roseville', 'The lateral from the building to the city main, including clearing blockages in it', 'The sewer main in the street'],
        ['Rocklin, Loomis, Penryn, Newcastle and part of Granite Bay (SPMUD)', 'The upper lateral, generally the part on private property', 'The public sewer, generally in the street or an easement'],
        ['Areas served by SacSewer', 'The upper lateral, from the house to the connection point', 'The lower lateral and the main'],
      ] } },
      { h: 'If your drains back up', p: ['Call the sewer agency before a plumber. If the problem is on their side, you shouldn’t be paying for it. Roseville answers sewer calls day and night at <a href="tel:+19167745750">(916) 774-5750</a>. SPMUD’s number is <a href="tel:+19167868555">(916) 786-8555</a>.', 'If they find the main is clear, the trouble is in your line. A drain cleaning company can clear a clog. Ask them to run a camera and give you the video.'] },
      { h: 'When clearing it isn’t enough', p: ['A line that clogs again within weeks often has a broken joint, a low spot or roots growing in. That needs a repair, not another cleaning. We don’t clear drains, but we do <a href="/services/sewer-line-repair/">repair and replace the pipe</a>, and a camera video lets us give you a much better answer.'] },
    ],
    sources: [
      { label: 'City of Roseville: call us first for sewer issues', href: 'https://www.roseville.ca.gov/environmental_utilities/at_your_service/sewer/call_us_first' },
      { label: 'SPMUD: customer and district responsibilities', href: 'https://spmud.ca.gov/customer-vs-spmud-responsibilities' },
      { label: 'SacSewer', href: 'https://sacsewer.com/' },
    ],
    service: 'sewer-line-repair',
  },
  {
    slug: 'bathroom-remodel-plumbing-checklist',
    title: 'Bathroom remodel plumbing: what to decide before the walls open',
    metaTitle: 'Bathroom Remodel Plumbing Checklist | Poly Plumbing',
    category: 'Remodels',
    excerpt: 'The decisions that have to be made before rough-in, plus the Roseville rules that affect your layout.',
    published: '2026-12-27',
    image: '/images/work/shower-pan-rough-in-bathroom-remodel.jpeg',
    imageAlt: 'Shower rough-in with supply lines, mixing valve and drain in a framed wall',
    imageSize: [750, 1000],
    answer: 'Before rough-in, settle the layout, the shower valve, any wall-mounted faucets, the drain position and the tub. Those parts go inside the wall or floor, so changing them after tile is expensive. Toilets, sinks and trim can wait.',
    sections: [
      { h: 'Decide these first', list: [
        'Where the toilet, shower and vanity go. Moving a drain is the biggest cost.',
        'The shower valve, and how many outlets it feeds: fixed head, handheld, tub filler.',
        'Wall-mounted faucets or tub fillers, because their bodies sit inside the wall.',
        'The drain type: center or linear.',
        'The thickness of your tile and backer, so the valve sits at the right depth.',
        'Niches and benches, so pipes stay out of the way.',
      ] },
      { h: 'Rules that shape the layout', p: ['These come from Roseville’s bathroom remodel handout. Other cities work from the same state code, but check with yours.'], table: { columns: ['Item', 'Requirement'], rows: [
        ['Shower size', 'At least 1,024 square inches inside, and big enough for a 30-inch circle'],
        ['Shower door', 'A clear opening of at least 22 inches'],
        ['Toilet space', '15 inches from its center to each side, and 24 inches clear in front'],
        ['New or replaced shower valve', 'Pressure balanced, 120°F at most'],
        ['Tub turned into a shower', 'A 2-inch trap and trap arm, often larger than the old tub drain'],
        ['Water use', 'Toilet 1.28 gallons per flush, showerhead 1.8 gallons per minute, faucet 1.2 gallons per minute'],
      ] } },
      { h: 'The best time to replace old pipe', p: ['If the house has galvanized water lines, replace the ones in the open walls now. You are already paying for demolition and drywall. It is also a good time to add shutoff valves you can reach.', 'See <a href="/services/repiping/">how to tell which pipe you have</a>.'] },
      { h: 'The order of work', list: ['Layout and fixture list', 'Demolition', 'Rough-in: drains, vents, water lines and valve', 'Test and inspection', 'Walls, waterproofing and tile', 'Finish plumbing: fixtures and trim'], p: ['Nothing should be covered until the rough plumbing has been inspected.'] },
    ],
    sources: [{ label: 'City of Roseville: bathroom remodel requirements (PDF)', href: 'https://www.roseville.ca.gov/Documents/Development%20Services/Applications%20Forms%20and%20Handouts/Building/Forms/2025%20Code_Bathroom%20Remodel%20Requirements.pdf' }],
    service: 'remodel-plumbing',
  },
  {
    slug: 'copper-or-pex-repipe',
    title: 'Copper or PEX for a repipe: how to choose',
    metaTitle: 'Copper or PEX for a Repipe? | Poly Plumbing',
    category: 'Repiping',
    excerpt: 'PEX suits most whole-home repipes. Copper is still the better choice in a few places.',
    published: '2026-12-27',
    image: '/images/work/whole-home-pex-repipe-elk-grove.jpeg',
    imageAlt: 'New PEX water lines run through open framing in Elk Grove',
    imageSize: [1000, 750],
    answer: 'For most whole-home repipes, PEX makes sense: it needs fewer wall openings, it doesn’t corrode, and it costs less. Choose copper where pipe is exposed, outdoors or next to a water heater, or if you prefer a material with a longer track record.',
    sections: [
      { h: 'Side by side', table: { columns: ['', 'PEX', 'Copper'], rows: [
        ['What it is', 'Flexible plastic tube', 'Rigid metal pipe'],
        ['Cost', 'Lower for material and labor', 'Higher for both'],
        ['Wall openings', 'Fewer, because it bends around corners', 'More, because each turn needs a fitting'],
        ['Corrosion', 'Doesn’t corrode', 'Can pit and leak, depending on the water'],
        ['Sunlight', 'Must be kept out of it', 'No problem'],
        ['Near a water heater', 'Needs a short metal section first', 'Fine'],
      ] } },
      { h: 'It doesn’t have to be one or the other', p: ['Many homes end up with both: copper at the water heater and wherever pipe is exposed, PEX inside the walls.'] },
      { h: 'If you live in Folsom', p: ['Pinhole leaks in copper have been a known problem there. If that is why you are repiping, ask about PEX. There is more on our <a href="/service-areas/folsom/">Folsom page</a>.'] },
      { h: 'Is PEX the same as polybutylene?', p: ['No. Polybutylene is an older gray plastic pipe that was made until the mid 1990s and has a poor record. PEX is a different material with different fittings. And despite our name, Poly Plumbing doesn’t install polybutylene. We replace it.'] },
    ],
    sources: [{ label: 'InterNACHI: polybutylene for inspectors', href: 'https://www.nachi.org/pb.htm' }],
    service: 'repiping',
  },
  {
    slug: 'tank-vs-tankless-water-heaters',
    title: 'Tank vs. Tankless Water Heaters: Which Is Right for Your Home?',
    metaTitle: 'Tank vs. Tankless Water Heaters | Poly Plumbing',
    category: 'Water heaters',
    excerpt: 'How the two compare on cost, hot water, space and lifespan, and when a tank is the smarter buy.',
    published: '2026-06-01',
    updated: '2026-12-27',
    image: '/images/services/tankless.jpeg',
    imageAlt: 'Tankless water heater installed in a Sacramento-area home',
    imageSize: [825, 1100],
    answer: 'Choose a tank if you want the lowest upfront cost or need hot water back quickly. Choose tankless if you run out of hot water, plan to stay in the home, or want the floor space back.',
    sections: [
      { h: 'Traditional tank water heaters', p: ['A tank stores hot water, commonly 40 or 50 gallons, and reheats it as you use it. It costs less upfront and is simple to replace. It takes up floor space, and typically lasts 8 to 12 years.'] },
      { h: 'Tankless water heaters', p: ['A tankless unit heats water as it flows, so it doesn’t run out. Its limit is flow: too many taps at once and the water cools or slows. ENERGY STAR puts life expectancy at about 20 years, and estimates that a certified gas model saves a family of four about $95 a year compared with a standard gas tank.', 'The first installation costs more, because it often needs a larger gas line, new venting and a power outlet. After that, plan on descaling it about once a year.'] },
      { h: 'Which one is right for you?', table: { columns: ['Your situation', 'Usually better'], rows: [
        ['The old tank failed and money is tight', 'Tank'],
        ['You run out of hot water most mornings', 'Tankless, or a larger tank'],
        ['You are selling within a year or two', 'Tank'],
        ['You are remodeling and want the space', 'Tankless'],
        ['Your existing tankless failed', 'Tankless, since the gas and venting are already there'],
      ] } },
      { h: 'Before you decide', p: ['Ask any plumber to check your gas line before quoting a tankless unit. If they don’t, the price can change halfway through the job. Either way, <a href="/blog/water-heater-permit-roseville/">you will need a permit</a>.'] },
    ],
    sources: [{ label: 'ENERGY STAR: whole-home tankless gas water heaters', href: 'https://www.energystar.gov/products/whole_home_tankless_gas_water_heaters/benefits-savings' }],
    service: 'tankless-water-heaters',
  },
  {
    slug: 'warning-signs-you-need-a-repipe',
    title: 'Warning Signs You Need a Repipe Before It’s an Emergency',
    metaTitle: 'Warning Signs You Need a Repipe | Poly Plumbing',
    category: 'Repiping',
    excerpt: 'Discolored water, low pressure and repeated leaks are the main ones. How to tell a repair from a repipe.',
    published: '2026-05-22',
    updated: '2026-12-27',
    image: '/images/services/repipe.jpg',
    imageAlt: 'Copper and PEX piping',
    imageSize: [1100, 733],
    answer: 'The strongest signs are repeated leaks in different places, rusty water, and weak flow at several fixtures. One leak on its own is usually just a repair.',
    sections: [
      { h: 'Discolored or rusty water', p: ['Brown or yellow water, or a metallic taste, often points to galvanized pipe rusting from the inside. If only the hot water is discolored, check the water heater first.'] },
      { h: 'Low or uneven water pressure', p: ['Rust and mineral buildup narrow old pipe, so flow drops at faucets and showers. A failing pressure regulator can cause the same thing and is a much smaller job, so rule it out.'] },
      { h: 'Leaks that keep coming back', p: ['If you have repaired pinhole leaks more than once, in different spots, the rest of the pipe is probably in similar condition.'] },
      { h: 'A pipe material with a poor record', p: ['Galvanized steel, polybutylene and Kitec are the common ones. Our <a href="/services/repiping/">repiping page</a> shows how to recognize each.'] },
      { h: 'Repair or repipe?', p: ['Add up what you have paid for repairs, drywall and paint over the last two years. If the next few leaks would cost a good part of a repipe, ask for a price on both. A plumber should be willing to tell you when a repair is enough.'] },
    ],
    service: 'repiping',
  },
  {
    slug: 'what-to-do-when-a-pipe-bursts',
    title: 'What To Do When a Pipe Bursts: A Step-by-Step Homeowner Guide',
    metaTitle: 'What To Do When a Pipe Bursts | Poly Plumbing',
    category: 'Emergencies',
    excerpt: 'Shut off the main valve, turn off the water heater, then drain the lines. Step by step, with where to look.',
    published: '2026-05-10',
    updated: '2026-12-27',
    image: '/images/services/burst-water-pipe.jpg',
    imageAlt: 'Water spraying from a burst pipe',
    imageSize: [1000, 667],
    answer: 'Shut off the main water valve first. Then turn off the water heater, open a low faucet to drain the pipes, stay away from wet electrical equipment, and call a plumber.',
    sections: [
      { h: '1. Shut off the water', p: ['The main valve is usually where the water line enters the house, on an outside wall or in the garage. Turn a round handle clockwise, or a lever a quarter turn. If it won’t move, use the valve at the meter or call your water provider.'] },
      { h: '2. Turn off the water heater', p: ['Set a gas heater to off, or switch off the breaker for an electric one, so it doesn’t heat an empty tank.'] },
      { h: '3. Drain the lines', p: ['Open the lowest cold faucet, then a hot one. This relieves pressure and empties what is left in the pipes.'] },
      { h: '4. Stay safe and protect your home', p: ['Keep out of standing water near outlets or the electrical panel. Move what you can, soak up water, and take photos before you clean up. Your insurer will want them.'] },
      { h: '5. Call a licensed plumber', p: ['Have your address ready, say whether the water is off, and describe where the leak is. You can reach us at <a href="tel:+19168499181">(916) 849-9181</a>, Monday to Saturday, 7am to 7pm.'] },
      { h: 'Do this today, before you need it', p: ['Find your main valve and check that it turns. Show everyone in the house where it is. If it is stuck or drips, have it replaced while nothing is wrong.'] },
    ],
    service: 'emergency-plumbing',
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)!;
export const showDate = (iso: string) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
