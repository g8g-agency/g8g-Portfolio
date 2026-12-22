'use client'

import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_EDITORIAL, MOTION_DURATIONS, VIEWPORT_ONCE } from '@/lib/motion'

interface BlurRevealProps {
  children: React.ReactNode
  delay?: number
  y?: number
  blur?: number
  scale?: number
  duration?: number
  className?: string
}

/**
 * BlurReveal – Once-only viewport entrance with subtle blur-to-sharp,
 * opacity, and upward settle. Automatically simplified for reduced motion.
 */
export function BlurReveal({
  children,
  delay = 0,
  y = 24,
  blur = 10,
  scale = 0.985,
  duration = MOTION_DURATIONS.base,
  className,
}: BlurRevealProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        scale,
        filter: `blur(${blur}px)`,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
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
