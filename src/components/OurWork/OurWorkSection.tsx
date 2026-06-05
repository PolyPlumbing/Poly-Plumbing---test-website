import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { InfiniteGallery } from './InfiniteGallery';
import { defaultProjects } from '../../data/projects';
import type { OurWorkSectionProps } from './types';

// ─── Shared easing curve (mirrors the site's existing spring feel) ───────────
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

/**
 * Produces a fade-up variant consistent with every other animated section
 * on the Poly Plumbing site.
 */
function fadeUp(delay: number) {
  return {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, delay, ease: EASE_OUT_EXPO },
    },
  };
}

/**
 * "Our Work" section.
 *
 * Desktop  → two columns: text left, infinite gallery right.
 * Mobile   → stacked: text first, gallery second.
 *
 * Matches the Poly Plumbing design system exactly:
 *   • #001C47 navy headings (Montserrat 800)
 *   • #19C2CC teal accents
 *   • Inter body text
 *   • 100px vertical section padding
 *   • max-w-[1200px] container
 *   • #EEF3F7 alternating section background
 */
export const OurWorkSection: React.FC<OurWorkSectionProps> = ({
  projects = defaultProjects,
  className = '',
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  // Trigger once when 15 % of the section is visible.
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      ref={sectionRef}
      className={`bg-[#EEF3F7] py-[100px] overflow-hidden ${className}`}
      aria-labelledby="our-work-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* ── Grid ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ════════════════════════════════════════════════════
              LEFT COLUMN — copy + CTA
          ════════════════════════════════════════════════════ */}
          <div className="lg:pt-4">

            {/* Eyebrow ─ same style as every section label site-wide */}
            <motion.p
              className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#19C2CC] mb-3"
              style={{ fontFamily: "'Inter', sans-serif" }}
              variants={fadeUp(0)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              Our Work
            </motion.p>

            {/* Heading ─ Montserrat 800, navy, tight tracking */}
            <motion.h2
              id="our-work-heading"
              className="text-[#001C47] font-extrabold leading-[1.1] tracking-[-0.025em] mb-5"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 'clamp(26px, 3.2vw, 40px)',
              }}
              variants={fadeUp(0.1)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              See The Quality<br />Behind Every Job
            </motion.h2>

            {/* Description ─ Inter, muted, generous line-height */}
            <motion.p
              className="text-[#64748B] text-base leading-[1.72] max-w-[480px] mb-9"
              style={{ fontFamily: "'Inter', sans-serif" }}
              variants={fadeUp(0.2)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              From leak repairs and water heater installations to sewer
              replacements and full repipes, we take pride in delivering clean,
              professional workmanship throughout the Sacramento area.
            </motion.p>

            {/* CTA ─ primary teal button, matches site-wide .btn-amber-lg */}
            <motion.div
              variants={fadeUp(0.3)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2
                           bg-[#19C2CC] hover:bg-[#14AAB3] text-white
                           font-semibold text-base rounded-lg
                           px-9 py-4
                           transition-all duration-200
                           hover:shadow-[0_6px_24px_rgba(25,194,204,0.40)]
                           hover:-translate-y-[2px] active:scale-[0.98]
                           focus-visible:outline focus-visible:outline-2
                           focus-visible:outline-offset-3 focus-visible:outline-[#19C2CC]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                View More Projects
                {/* Arrow icon — same style used in service links */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>

            {/* ── Trust pill row (mirrors hero trust items) ─────── */}
            <motion.div
              className="flex flex-wrap gap-x-6 gap-y-2.5 mt-10 pt-8
                         border-t border-[#D9E2EC]"
              variants={fadeUp(0.4)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {[
                '500+ Projects Completed',
                'Sacramento Region',
                'Licensed & Insured',
              ].map((badge) => (
                <span
                  key={badge}
                  className="flex items-center gap-2 text-[13px] font-medium text-[#64748B]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {/* Teal filled check — matches hero trust icons exactly */}
                  <span
                    className="inline-flex items-center justify-center
                               w-[18px] h-[18px] rounded-full bg-[#19C2CC]
                               text-white text-[10px] font-bold flex-shrink-0"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ════════════════════════════════════════════════════
              RIGHT COLUMN — infinite gallery
              Overflows the column boundary on the right so cards
              bleed toward the viewport edge.
          ════════════════════════════════════════════════════ */}
          <div className="-mr-6 lg:-mr-0 xl:-mr-16">
            <InfiniteGallery
              projects={projects}
              isInView={isInView}
              maskColor="#EEF3F7"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurWorkSection;
