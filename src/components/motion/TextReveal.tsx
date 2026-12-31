'use client'

import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_EDITORIAL, STAGGER_DEFAULTS, VIEWPORT_ONCE } from '@/lib/motion'

export interface TextSegment {
  text: string
  className?: string
}

interface TextRevealProps {
  segments: TextSegment[]
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  id?: string
  className?: string
  delay?: number
  staggerSec?: number
  mode?: 'words' | 'mask'
}

/**
 * TextReveal – Editorial staggered word-by-word or masked reveal.
 * Uses a single viewport observer on the heading container and respects prefers-reduced-motion.
 */
export function TextReveal({
  segments,
  as: Tag = 'h2',
  id,
  className = '',
  delay = 0,
  staggerSec = STAGGER_DEFAULTS.words,
  mode = 'words',
}: TextRevealProps) {
  const reduced = useReducedMotion()

  const wordTokens: Array<{ word: string; className?: string; isLast: boolean }> = []
  segments.forEach((seg) => {
    const parts = seg.text.trim().split(/\s+/).filter(Boolean)
    parts.forEach((word) => {
      wordTokens.push({ word, className: seg.className, isLast: false })
    })
  })
  if (wordTokens.length > 0) {
    wordTokens[wordTokens.length - 1].isLast = true
  }

  if (reduced) {
    return (
      <Tag id={id} className={className}>
        {segments.map((seg, i) => (
          <React.Fragment key={i}>
            {i > 0 ? ' ' : ''}
            <span className={seg.className}>{seg.text}</span>
          </React.Fragment>
        ))}
      </Tag>
    )
  }

  const MotionTag = motion[Tag]

  return (
    <MotionTag
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerSec,
            delayChildren: delay,
          },
        },
      }}
    >
      {wordTokens.map((token, idx) => (
        <span
          key={`${token.word}-${idx}`}
          className={mode === 'mask' ? 'inline-block overflow-hidden align-bottom' : 'inline-block'}
        >
          <motion.span
            className={`inline-block ${token.className ?? ''}`}
            variants={{
              hidden:
                mode === 'mask'
                  ? { opacity: 0, y: '105%' }
                  : { opacity: 0, y: 18, filter: 'blur(8px)' },
              visible:
                mode === 'mask'
                  ? {
                      opacity: 1,
                      y: '0%',
                      transition: { duration: 0.65, ease: EASE_EDITORIAL },
                    }
                  : {
                      opacity: 1,
                      y: 0,
                      filter: 'blur(0px)',
                      transition: { duration: 0.65, ease: EASE_EDITORIAL },
                    },
            }}
          >
            {token.word}
          </motion.span>
          {!token.isLast ? '\u00A0' : ''}
        </span>
      ))}
    </MotionTag>
  )
}
