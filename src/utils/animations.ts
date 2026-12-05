import type { Transition, Variants } from 'framer-motion';

/**
 * Smooth royal deceleration curve tuned for 60fps mobile animations.
 * Only animates GPU-composited properties (transform, opacity).
 */
export const ROYAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.16,
} as const;

export const cardHoverTransition: Transition = {
  duration: 0.32,
  ease: ROYAL_EASE,
};

export const heroStaggerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: ROYAL_EASE,
    },
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: ROYAL_EASE,
    },
  },
};

export const staggerGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

export const cardRevealVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: ROYAL_EASE,
    },
  },
};

export const timelineStepVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.14,
      ease: ROYAL_EASE,
    },
  }),
};

export const timelineLineVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.85,
      delay: 0.2,
      ease: ROYAL_EASE,
    },
  },
};
