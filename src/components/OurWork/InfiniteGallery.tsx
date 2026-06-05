import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInfiniteGallery } from '../../hooks/useInfiniteGallery';
import { ProjectCard, CARD_WIDTH, CARD_GAP } from './ProjectCard';
import type { Project } from './types';

interface InfiniteGalleryProps {
  projects: Project[];
  isInView: boolean;
  /** Background colour of the parent section, used for the edge fade masks. */
  maskColor?: string;
}

/**
 * Renders a seamlessly looping horizontal carousel.
 *
 * Items are duplicated 3× so there's always content filling the viewport
 * regardless of drag direction. The auto-scroll hook drives a single
 * MotionValue that is applied to the track; drag events read/write that
 * same value so animation and drag are perfectly in sync.
 */
export const InfiniteGallery: React.FC<InfiniteGalleryProps> = ({
  projects,
  isInView,
  maskColor = '#EEF3F7',
}) => {
  // Triplicate for a seamless loop in both directions.
  const tripled = [...projects, ...projects, ...projects];

  const { x, pause, resume, handleDragStart, handleDragEnd } =
    useInfiniteGallery({
      itemCount: projects.length,
      itemWidth: CARD_WIDTH,
      gap: CARD_GAP,
    });

  // React state used to suppress card-level hover effects during drag.
  const [isDragging, setIsDragging] = useState(false);
  const dragLockRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onDragStart = useCallback(() => {
    setIsDragging(true);
    handleDragStart();
  }, [handleDragStart]);

  const onDragEnd = useCallback(() => {
    // Small delay prevents a spurious hover state immediately after release.
    dragLockRef.current = setTimeout(() => setIsDragging(false), 80);
    handleDragEnd();
  }, [handleDragEnd]);

  // Keyboard scroll: left/right arrows move the track while focused.
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') x.set(x.get() + (CARD_WIDTH + CARD_GAP));
      if (e.key === 'ArrowRight') x.set(x.get() - (CARD_WIDTH + CARD_GAP));
    },
    [x]
  );

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Project gallery — use arrow keys to scroll"
      tabIndex={0}
    >
      {/* ── Track ──────────────────────────────────────────────── */}
      <motion.div
        className="flex"
        style={{
          x,
          gap: CARD_GAP,
          // Ensure the track is never narrower than its content.
          width: 'max-content',
          cursor: isDragging ? 'grabbing' : 'grab',
        }}
        drag="x"
        dragConstraints={{ right: 0 }}
        dragElastic={0.08}
        dragMomentum
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        // Stagger the entire track into view when the section enters viewport.
        initial={{ opacity: 0, y: 36 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {tripled.map((project, i) => (
          <ProjectCard
            key={`${project.id}-${i}`}
            project={project}
            isDragging={isDragging}
            index={i}
          />
        ))}
      </motion.div>

      {/* ── Left gradient mask ──────────────────────────────────── */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10"
        style={{
          background: `linear-gradient(to right, ${maskColor} 0%, ${maskColor}00 100%)`,
        }}
        aria-hidden="true"
      />

      {/* ── Right gradient mask ─────────────────────────────────── */}
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10"
        style={{
          background: `linear-gradient(to left, ${maskColor} 0%, ${maskColor}00 100%)`,
        }}
        aria-hidden="true"
      />
    </div>
  );
};
