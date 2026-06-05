/**
 * ─────────────────────────────────────────────────────────────────
 *  OurWorkSection — Usage Examples
 * ─────────────────────────────────────────────────────────────────
 *
 *  SETUP
 *  ─────
 *  1. Install deps:
 *       npm install framer-motion
 *
 *  2. Copy project photos into your public directory:
 *       cp "Home Page Pics/*.jpeg" public/images/
 *
 *  3. Ensure Montserrat + Inter are loaded (add to <head> or a
 *     global CSS import):
 *
 *       <link
 *         href="https://fonts.googleapis.com/css2?
 *               family=Montserrat:wght@700;800;900
 *               &family=Inter:wght@400;500;600;700
 *               &display=swap"
 *         rel="stylesheet"
 *       />
 *
 *  4. Tailwind config — add these to tailwind.config.ts if you want
 *     named tokens instead of arbitrary values:
 *
 *       theme: {
 *         extend: {
 *           colors: {
 *             navy:  '#001C47',
 *             teal:  '#19C2CC',
 *           },
 *           fontFamily: {
 *             montserrat: ['Montserrat', 'sans-serif'],
 *             inter:      ['Inter',      'sans-serif'],
 *           },
 *         },
 *       }
 * ─────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { OurWorkSection } from './OurWorkSection';
import type { Project } from './types';

// ── 1. Default usage (uses built-in project data) ────────────────
export const DefaultExample = () => <OurWorkSection />;

// ── 2. Custom project list ───────────────────────────────────────
const customProjects: Project[] = [
  {
    id: 'project-1',
    image: '/images/IMG_0016.jpeg',
    title: 'Master Bathroom Remodel',
    service: 'Fixture Installation',
    description: 'Full plumbing rough-in and finish work, Sacramento, CA.',
  },
  {
    id: 'project-2',
    image: '/images/IMG_2275.jpeg',
    title: 'Tankless Water Heater',
    service: 'Water Heater Installation',
    description: 'Navien tankless unit with recirculation pump, Folsom, CA.',
  },
  // Add as many as you like — the gallery triples items internally
  // to ensure seamless looping even with just 2–3 projects.
];

export const CustomDataExample = () => (
  <OurWorkSection projects={customProjects} />
);

// ── 3. Inside a full page layout ─────────────────────────────────
export const PageExample = () => (
  <main>
    {/* ...other sections... */}
    <OurWorkSection />
    {/* ...FAQ, footer... */}
  </main>
);

// ── 4. Section placement in the Poly Plumbing page flow ──────────
//
//  Current order:
//    Hero → Strip → Services → Stats → Reviews →
//    Guarantee → ServiceArea → Contact → Blog → FAQ → Footer
//
//  Recommended insertion point (between Blog and FAQ):
//    ... → Blog (#EEF3F7) → OurWork (#EEF3F7 or white) → FAQ (white) → ...
//
//  OurWorkSection defaults to bg-[#EEF3F7] to stay consistent with
//  the alternating white / light-gray pattern already in use.
