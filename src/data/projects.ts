import type { Project } from '../components/OurWork/types';

/**
 * Place the images from "Home Page Pics/" in your project's
 * public/images/ directory, then the paths below resolve correctly.
 *
 * Example (Next.js / Vite):
 *   cp "Home Page Pics/*.jpeg" public/images/
 */
export const defaultProjects: Project[] = [
  {
    id: 'bathroom-remodel',
    image: '/images/IMG_0016.jpeg',
    title: 'Bathroom Remodel',
    service: 'Fixture Installation',
    description: 'Complete bathroom rough-in and fixture install, Sacramento, CA.',
  },
  {
    id: 'whole-home-repipe',
    image: '/images/IMG_2241.jpeg',
    title: 'Whole Home Repipe',
    service: 'PEX Repiping',
    description: 'Full PEX repipe with manifold system, Elk Grove, CA.',
  },
  {
    id: 'dual-tankless',
    image: '/images/IMG_2275.jpeg',
    title: 'Dual Tankless Install',
    service: 'Water Heater Installation',
    description: 'Back-to-back tankless water heater system, Folsom, CA.',
  },
  {
    id: 'new-construction',
    image: '/images/IMG_4520.jpeg',
    title: 'New Construction',
    service: 'Rough-In Plumbing',
    description: 'Complete rough-in for new residential build, Rocklin, CA.',
  },
  {
    id: 'overhead-copper',
    image: '/images/IMG_4605.jpeg',
    title: 'Overhead Pipe Run',
    service: 'Copper Repiping',
    description: 'Copper supply line repiping and rerouting, Sacramento, CA.',
  },
  {
    id: 'sewer-replacement',
    image: '/images/IMG_4645.jpeg',
    title: 'Sewer Line Replacement',
    service: 'Underground Sewer',
    description: 'Full underground sewer replacement, Roseville, CA.',
  },
  {
    id: 'exterior-gas',
    image: '/images/IMG_4883.jpeg',
    title: 'Exterior Gas & Water',
    service: 'Copper Pipe Installation',
    description: 'Exterior copper gas and water service lines, Sacramento, CA.',
  },
];
