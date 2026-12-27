// ─────────────────────────────────────────────────────────────
// PROJECTS. One list feeds /projects/, the matching service and city pages,
// the sitemap and llms.txt.
//
// To add a job: put the photos in public/images/work, run `npm run photos`,
// then add an entry at the top. With a `story` it gets its own page at
// /projects/<id>/. Without one it is a card that links to the service.
// Write only what the photos, the customer or Max confirm. No street names,
// house numbers, license plates or prices.
// ─────────────────────────────────────────────────────────────
import type { Photo } from './services';
import type { QuoteKey } from './customerQuotes';

export const projectTypes = ['Remodels', 'Water heaters', 'Repipes', 'Water and sewer lines', 'New construction'] as const;

export interface Project {
  id: string;
  type: (typeof projectTypes)[number];
  title: string;
  city: string;
  text: string; // one or two sentences for cards
  photo?: Photo;
  quote?: QuoteKey; // shown on the card when there is no photo
  service: string; // slug of the matching service page
  href?: string; // only when the job's page lives somewhere else
  story?: {
    h1: string;
    metaTitle: string;
    metaDescription: string;
    sub: string;
    facts: [string, string][];
    overview: string[];
    before: Photo;
    after: Photo;
    stagesHeading: string;
    stages: { t: string; d: string; photo: Photo }[];
    quote?: QuoteKey;
    next: { heading: string; text: string };
    ctaHeading: string;
  };
}

const work = '/images/work/';
const line = work + 'lincoln-water-line-';

export const projects: Project[] = [
  {
    id: 'lincoln-water-line-replacement',
    type: 'Water and sewer lines',
    title: 'Burst water line, replaced from the meter to the house',
    city: 'Lincoln',
    text: 'John’s main water service line had split underground. In two days we ran about 30 feet of new line, rebuilt the riser at the house, and patched the walkway we had to cut.',
    photo: { src: line + 'trench.jpeg', width: 1300, height: 1248, alt: 'New water line bedded in sand in an open trench running from the City of Lincoln meter box to the house' },
    service: 'water-line-replacement',
    // Length and duration are from Max (2026-12-27). Pipe size and price are not stated.
    story: {
      h1: 'A burst water line in Lincoln, replaced',
      metaTitle: 'Water Line Replacement in Lincoln, CA | Poly Plumbing',
      metaDescription: 'A burst main water line in Lincoln, CA, replaced in two days: about 30 feet from meter to house. See the photos and the customer’s review.',
      sub: 'The main water service to John’s home failed underground. We replaced about 30 feet of line in two days.',
      facts: [['Where', 'Lincoln, CA'], ['Work', 'Main water line replacement'], ['Length', 'About 30 feet'], ['Time', 'Two days'], ['Also done', 'New riser, regulator and shutoffs, walkway patched']],
      overview: [
        'John called after the main water service line failed. Several plumbers came out to give estimates. We started at the meter box, showed John what we found, and priced the work from that.',
        'The buried pipe had split open along its side. We replaced the line from the meter to the house and rebuilt the point where it comes up at the wall.',
      ],
      before: { src: line + 'split-pipe.jpeg', width: 1100, height: 1357, position: '45% 60%', alt: 'Split blue water service pipe lying in a flooded trench', caption: 'The old line had split open and filled the trench with water.' },
      after: { src: line + 'finished.jpeg', width: 1100, height: 1255, position: '45% 40%', alt: 'New copper riser with pressure regulator, shutoff valves and hose bib beside a stone wall, with the soil filled back in', caption: 'A new riser with a pressure regulator, shutoffs and a hose bib, backfilled.' },
      stagesHeading: 'How the job went',
      stages: [
        { t: 'New line, bedded in sand', d: 'We opened a trench across the front yard, with the buried utilities flagged, and laid about 30 feet of new line on a bed of sand so no rocks press against the pipe.', photo: { src: line + 'trench.jpeg', width: 1300, height: 1248, alt: 'New water line bedded in sand in an open trench running from the City of Lincoln meter box toward the house' } },
        { t: 'A new riser at the wall', d: 'Where the line comes up, we built a copper riser with a pressure regulator, a main shutoff, a second shutoff for the branch line, and a hose bib. Every valve is easy to reach.', photo: { src: line + 'new-riser.jpeg', width: 1100, height: 1467, alt: 'New copper riser with regulator, two shutoff valves and hose bib, connected to white PVC pipe in the open trench' } },
        { t: 'The walkway patched', d: 'The trench had to cross the front walkway. We poured new concrete in the section we cut. In the photo it is still fresh, which is why it looks darker.', photo: { src: line + 'walkway.jpeg', width: 1300, height: 721, alt: 'Freshly poured concrete strip in a front walkway where the trench crossed' } },
      ],
      quote: 'john',
      next: { heading: 'If your water bill has jumped', text: 'A buried leak often shows up on the bill first. You can check for one in five minutes.' },
      ctaHeading: 'Water line leaking?',
    },
  },
  {
    id: 'lincoln-tankless',
    type: 'Water heaters',
    title: 'Tankless water heater, replaced and moved',
    city: 'Lincoln',
    text: 'David’s old tankless unit had failed, and it needed to move to a better spot. We installed a new Navien and rerouted the water and gas lines to reach it.',
    photo: { src: work + 'lincoln-tankless-installed.jpeg', width: 1125, height: 1500, position: '50% 40%', alt: 'Navien tankless water heater installed in a Lincoln home with copper water lines and a yellow gas line' },
    service: 'tankless-water-heaters',
    href: '/services/tankless-water-heater-installation-lincoln/',
  },
  { id: 'bathroom', type: 'Remodels', title: 'Bathroom remodel', city: 'Sacramento', text: 'Plumbed from rough-in to finished fixtures.', photo: { src: work + 'bathroom-remodel-plumbing-sacramento.jpeg', width: 750, height: 1000, alt: 'Finished bathroom with a freestanding tub, wall-mounted filler and tiled shower' }, service: 'remodel-plumbing' },
  { id: 'antelope-repipe', type: 'Repipes', title: 'Galvanized to PEX, with two tankless units', city: 'Antelope', text: 'We repiped Vadim’s home from galvanized pipe to new PEX and installed two tankless water heaters with a recirculation system.', quote: 'vadim', service: 'repiping' },
  { id: 'rocklin-rough-in', type: 'New construction', title: 'New home rough-in', city: 'Rocklin', text: 'A complete residential rough-in through open framing.', photo: { src: work + 'new-construction-rough-in-rocklin.jpeg', width: 750, height: 1000, alt: 'Drain, vent and water lines in the open framing of a new home' }, service: 'new-construction-adu-plumbing' },
  { id: 'folsom-tankless', type: 'Water heaters', title: 'Two tankless water heaters', city: 'Folsom', text: 'Two units side by side, sharing gas and water lines.', photo: { src: work + 'dual-tankless-install-folsom.jpeg', width: 750, height: 1000, alt: 'Two wall-mounted tankless water heaters with black iron gas piping' }, service: 'tankless-water-heaters' },
  { id: 'elk-grove-repipe', type: 'Repipes', title: 'Whole-home repipe', city: 'Elk Grove', text: 'New PEX water lines run through an opened wall.', photo: { src: work + 'whole-home-pex-repipe-elk-grove.jpeg', width: 1000, height: 750, alt: 'Blue PEX water lines and drain piping in an opened wall' }, service: 'repiping' },
  { id: 'sacramento-underground', type: 'Water and sewer lines', title: 'Underground sewer and drain lines', city: 'Sacramento', text: 'New pipe laid and sloped before the trenches are filled.', photo: { src: work + 'sewer-line-replacement-sacramento.jpeg', width: 750, height: 1000, alt: 'New drain and sewer piping laid in open trenches' }, service: 'sewer-line-repair' },
  { id: 'rancho-cordova-water', type: 'Water and sewer lines', title: 'Water service installation', city: 'Rancho Cordova', text: 'New service piping with shutoff valves.', photo: { src: work + 'water-service-line-rancho-cordova.jpeg', width: 750, height: 1000, alt: 'Copper water service piping and valves against an exterior wall' }, service: 'water-line-replacement' },
  { id: 'elk-grove-shower', type: 'Remodels', title: 'Shower valve installation', city: 'Elk Grove', text: 'Valve and riser set in the framing, ready for tile.', photo: { src: work + 'shower-valve-install-elk-grove.jpeg', width: 750, height: 1000, alt: 'Shower valve and copper riser mounted in wall framing' }, service: 'remodel-plumbing' },
  { id: 'shower-rough-in', type: 'Remodels', title: 'Shower rough-in', city: '', text: 'New drain, supply lines and valve during a bathroom remodel.', photo: { src: work + 'shower-pan-rough-in-bathroom-remodel.jpeg', width: 750, height: 1000, alt: 'Shower rough-in with supply lines, mixing valve and drain in an open wall' }, service: 'remodel-plumbing' },
];

/** The job's own page, if it has one. */
export const jobPage = (p: Project) => p.href ?? (p.story ? `/projects/${p.id}/` : undefined);
export const projectLink = (p: Project) => jobPage(p) ?? `/services/${p.service}/`;
