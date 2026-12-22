import type { Variants } from 'motion/react'

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some',
} as const

export const MOTION_DURATIONS = {
  fast: 0.45,
  base: 0.72,
  slow: 0.88,
} as const

export const STAGGER_DEFAULTS = {
  words: 0.075,
  items: 0.09,
} as const

/** Check prefers-reduced-motion at runtime */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Fade up variant (entrance) */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
}

/** Simple fade variant */
export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

/** Blur-to-sharp + upward + subtle scale reveal */
export const blurReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.98,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: MOTION_DURATIONS.base,
      ease: EASE_EDITORIAL,
    },
  },
}

/** Restrained morphing card reveal */
export const morphCardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.97,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: MOTION_DURATIONS.slow,
      ease: EASE_EDITORIAL,
    },
  },
}

/** Stagger container – children animate in sequence */
export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER_DEFAULTS.items,
      delayChildren: 0.05,
    },
  },
}

/** Scale + fade for media frames */
export const mediaReveal: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_EDITORIAL },
  },
}

/** Slide in from left */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE_EDITORIAL },
  },
}

/** Slide in from right */
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE_EDITORIAL },
  },
}
