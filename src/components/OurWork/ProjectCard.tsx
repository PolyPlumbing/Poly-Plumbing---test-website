import React from 'react';
import { motion } from 'framer-motion';
import type { Project } from './types';

export const CARD_WIDTH = 320;
export const CARD_HEIGHT = 260;
export const CARD_GAP = 20;

interface ProjectCardProps {
  project: Project;
  /** Suppresses whileHover during drag to avoid jitter. */
  isDragging: boolean;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  isDragging,
  index,
}) => {
  return (
    <motion.article
      className="group relative flex-shrink-0 overflow-hidden rounded-xl cursor-pointer select-none
                 border border-[#D9E2EC] shadow-[0_1px_4px_rgba(0,28,71,0.05)]"
      style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
      whileHover={isDragging ? {} : { scale: 1.03, y: -4 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      tabIndex={0}
      role="img"
      aria-label={`${project.title} — ${project.service}`}
      // Allow keyboard users to "open" the card overlay
      onFocus={(e) => e.currentTarget.setAttribute('data-focused', 'true')}
      onBlur={(e) => e.currentTarget.removeAttribute('data-focused')}
    >
      {/* ── Photo ─────────────────────────────────────────────── */}
      <img
        src={project.image}
        alt={`${project.title} — ${project.service}`}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700
                   group-hover:scale-[1.06]"
        loading={index < 3 ? 'eager' : 'lazy'}
        draggable={false}
      />

      {/* ── Permanent bottom gradient — gives depth at rest ────── */}
      <div
        className="absolute inset-0 bg-gradient-to-t
                   from-[#001C47]/65 via-[#001C47]/10 to-transparent"
        aria-hidden="true"
      />

      {/* ── Hover overlay ─────────────────────────────────────── */}
      <div
        className="absolute inset-0 bg-gradient-to-t
                   from-[#001C47]/95 via-[#001C47]/55 to-[#001C47]/5
                   opacity-0 transition-opacity duration-300
                   group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* ── Teal accent bar ───────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 w-full h-[3px] bg-[#19C2CC]
                   origin-left scale-x-0 transition-transform duration-300
                   group-hover:scale-x-100"
        aria-hidden="true"
      />

      {/* ── Text reveal ───────────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 p-5 pb-6
                   translate-y-2 opacity-0 transition-all duration-300
                   group-hover:translate-y-0 group-hover:opacity-100"
      >
        {/* Service type — teal eyebrow */}
        <p
          className="text-[#19C2CC] text-[11px] font-bold tracking-[0.1em] uppercase mb-1.5"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {project.service}
        </p>

        {/* Project title */}
        <h3
          className="text-white font-bold text-[17px] leading-tight mb-1.5 tracking-[-0.01em]"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {project.title}
        </h3>

        {/* Short description */}
        <p
          className="text-white/70 text-sm leading-snug"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {project.description}
        </p>
      </div>
    </motion.article>
  );
};
