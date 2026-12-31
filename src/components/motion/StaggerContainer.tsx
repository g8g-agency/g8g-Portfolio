'use client'

import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_EDITORIAL, MOTION_DURATIONS, STAGGER_DEFAULTS, VIEWPORT_ONCE } from '@/lib/motion'

interface StaggerContainerProps {
  children: React.ReactNode
  className?: string
  staggerSec?: number
  delayChildren?: number
}

export function StaggerContainer({
  children,
  className,
  staggerSec = STAGGER_DEFAULTS.items,
  delayChildren = 0.05,
}: StaggerContainerProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerSec,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: React.ReactNode
  className?: string
  y?: number
  blur?: number
}

export function StaggerItem({
  children,
  className,
  y = 24,
  blur = 8,
}: StaggerItemProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          y,
          scale: 0.975,
          filter: `blur(${blur}px)`,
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
      }}
    >
      {children}
    </motion.div>
  )
}
