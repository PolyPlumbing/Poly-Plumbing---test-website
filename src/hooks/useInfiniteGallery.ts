import { useRef, useCallback } from 'react';
import {
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
  MotionValue,
} from 'framer-motion';

/** Pixels to advance per animation frame (~60 fps = ~33 px/s). */
const SCROLL_SPEED = 0.55;

export interface UseInfiniteGalleryOptions {
  /** Number of unique items (before duplication). */
  itemCount: number;
  itemWidth: number;
  gap: number;
}

export interface UseInfiniteGalleryReturn {
  /** MotionValue driving translateX of the track. */
  x: MotionValue<number>;
  pause: () => void;
  resume: () => void;
  handleDragStart: () => void;
  handleDragEnd: () => void;
}

/**
 * Drives a seamlessly looping horizontal gallery.
 *
 * Strategy: the gallery renders items duplicated 3× so there is always
 * content before and after the visible window. The animation continuously
 * decrements x; once it crosses -singleSetWidth the value jumps forward
 * by exactly singleSetWidth — invisible because the content repeats.
 */
export function useInfiniteGallery({
  itemCount,
  itemWidth,
  gap,
}: UseInfiniteGalleryOptions): UseInfiniteGalleryReturn {
  const x = useMotionValue(0);
  const isPaused = useRef(false);
  const isDragging = useRef(false);
  // Evaluated at render time; safe to use inside the frame callback closure.
  const prefersReducedMotion = useReducedMotion();

  const singleSetWidth = itemCount * (itemWidth + gap);

  useAnimationFrame(() => {
    if (prefersReducedMotion || isPaused.current || isDragging.current) return;

    const current = x.get();
    const next = current - SCROLL_SPEED;

    // Seamless jump: once we've advanced a full set, snap back by exactly
    // one set width. Because items repeat, the jump is invisible.
    if (next <= -singleSetWidth) {
      x.set(next + singleSetWidth);
    } else {
      x.set(next);
    }
  });

  const pause = useCallback(() => {
    isPaused.current = true;
  }, []);

  const resume = useCallback(() => {
    isPaused.current = false;
  }, []);

  const handleDragStart = useCallback(() => {
    isDragging.current = true;
    isPaused.current = true;
  }, []);

  const handleDragEnd = useCallback(() => {
    isDragging.current = false;
    isPaused.current = false;

    // After a free drag the x value may be outside [−singleSetWidth, 0].
    // Normalise it so the seamless reset logic keeps working.
    let current = x.get();
    while (current > 0) current -= singleSetWidth;
    while (current < -singleSetWidth) current += singleSetWidth;
    x.set(current);
  }, [x, singleSetWidth]);

  return { x, pause, resume, handleDragStart, handleDragEnd };
}
