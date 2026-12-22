'use client'

import React from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import clsx from 'clsx'

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'text'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  as?: 'button' | 'a'
  href?: string
  to?: string
  children: React.ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 font-body font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary rounded-full select-none whitespace-nowrap'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-soft-white hover:bg-[#2A201B] active:bg-ink shadow-pill',
  secondary:
    'border border-border-warm bg-soft-white text-ink hover:border-ink hover:bg-cream active:bg-cream',
  accent:
    'bg-brand-orange text-white hover:bg-brand-burnt active:bg-brand-burnt shadow-pill',
  text:
    'text-ink hover:text-brand-orange underline-offset-4 hover:underline p-0 bg-transparent rounded-none',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'text-xs md:text-sm px-4 py-2',
  md: 'text-sm md:text-base px-6 py-2.5 md:py-3',
  lg: 'text-base md:text-lg px-8 py-3.5 md:py-4',
}

const MotionLink = motion.create(Link)

/**
 * Button – primary (dark pill), secondary (clean white/border pill), accent (hot pink), text.
 * Includes Motion press / hover feedback.
 * Supports Next.js Link transitions when 'to' or internal 'href' is provided.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  as = 'button',
  href,
  to,
  className,
  children,
  ...props
}: ButtonProps) {
  const reduced = useReducedMotion()

  const classes = clsx(base, variants[variant], sizes[size], className)

  const motionProps = reduced
    ? {}
    : {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
        transition: { type: 'spring' as const, stiffness: 400, damping: 25 },
      }

  const destination = to || href

  // Internal client navigation
  if (destination && destination.startsWith('/') && !destination.startsWith('/#')) {
    return (
      <MotionLink href={destination} className={classes} {...motionProps}>
        {children}
      </MotionLink>
    )
  }

  // Anchor / Hash or external link
  if (as === 'a' && destination) {
    return (
      <motion.a href={destination} className={classes} {...motionProps}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button className={classes} {...motionProps} {...(props as object)}>
      {children}
    </motion.button>
  )
}
