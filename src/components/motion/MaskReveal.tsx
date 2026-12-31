'use client'

import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_EDITORIAL, MOTION_DURATIONS, VIEWPORT_ONCE } from '@/lib/motion'

interface MaskRevealProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
}

/**
 * MaskReveal – Smooth editorial clip-path & subtle scale settle for images and frames.
 */
export function MaskReveal({
  children,
  delay = 0,
  duration = MOTION_DURATIONS.slow,
  className,
}: MaskRevealProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0.85,
        scale: 1.03,
        clipPath: 'inset(0 0 18% 0 round 16px)',
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        clipPath: 'inset(0 0 0% 0 round 16px)',
      }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  )
}
