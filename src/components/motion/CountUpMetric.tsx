'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

interface CountUpMetricProps {
  value: string
  className?: string
  durationMs?: number
}

/**
 * CountUpMetric – Animates numeric prefix upward once when entering viewport
 * (e.g. "30+" counts 0 -> 30+), preserving exact value under reduced-motion.
 */
export function CountUpMetric({
  value,
  className,
  durationMs = 850,
}: CountUpMetricProps) {
  const ref = useRef<HTMLParagraphElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduced = useReducedMotion()

  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : null
  const suffix = match ? match[2] : ''

  const [display, setDisplay] = useState<string>(value)

  useEffect(() => {
    if (!inView || reduced || target === null) {
      setDisplay(value)
      return
    }

    let rafId = 0
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      const current = Math.round(eased * target)
      setDisplay(`${current}${suffix}`)
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    setDisplay(`0${suffix}`)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [inView, reduced, target, suffix, value, durationMs])

  return (
    <p ref={ref} className={className}>
      {display}
    </p>
  )
}
