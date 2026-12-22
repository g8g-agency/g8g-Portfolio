'use client'

import React from 'react'
import { PageContainer } from '../layout/PageContainer'
import { BlurReveal } from '../motion/BlurReveal'
import { TextReveal } from '../motion/TextReveal'
import { StaggerContainer, StaggerItem } from '../motion/StaggerContainer'
import { CountUpMetric } from '../motion/CountUpMetric'

interface CredibilityMetric {
  value: string
  label: string
  context: string
}

const VERIFIED_METRICS: CredibilityMetric[] = [
  {
    value: '30+',
    label: 'Video Works Created',
    context: 'Commercial & Brand Films',
  },
  {
    value: '5',
    label: 'Published Case Studies',
    context: '5 Industries Represented',
  },
  {
    value: '2',
    label: 'Social Channels Managed',
    context: 'Instagram & LinkedIn',
  },
]

const TICKER_ITEMS = [
  'SOCIAL MEDIA MANAGEMENT',
  'INSTAGRAM & LINKEDIN GROWTH',
  'COMMERCIAL VIDEO PRODUCTION',
  '3D CGI & MOTION GRAPHICS',
  'AI VIDEO CREATION',
  'REELS & SHORT-FORM VIDEO',
  'DIGITAL BRAND STRATEGY',
  'CREATIVE DIRECTION',
] as const

/**
 * BrandCredibilitySection – Editorial metrics & moving capability ticker
 * styled in the G8G Media orange & warm cream brand system.
 */
export function BrandCredibilitySection() {
  const tickerLoop = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <section
      id="about"
      aria-labelledby="credibility-heading"
      className="bg-brand-hero text-soft-white overflow-hidden scroll-mt-24"
    >
      <PageContainer className="py-14 sm:py-20 lg:py-24">
        {/* Top Two-Column Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <TextReveal
              id="credibility-heading"
              as="h2"
              segments={[
                { text: 'Creative. Strategic.' },
                { text: 'Growth.', className: 'text-cream/75' },
              ]}
              className="font-display font-bold text-[clamp(2.35rem,4.5vw,4.15rem)] leading-[0.96] tracking-[-0.02em] text-soft-white"
            />
          </div>

          <BlurReveal delay={0.14} y={18} blur={8} className="lg:col-span-5 lg:pt-1">
            <p className="font-body text-sm sm:text-base text-cream/90 leading-relaxed max-w-md lg:ml-auto">
              G8G Media is a creative media and digital brand growth agency uniting social
              media management, Instagram and LinkedIn growth, commercial video production,
              3D CGI, and AI-assisted content for businesses across India and global markets.
            </p>
          </BlurReveal>
        </div>

        {/* 3-Column Verified Metrics Row */}
        <StaggerContainer
          staggerSec={0.1}
          className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10"
        >
          {VERIFIED_METRICS.map((metric) => (
            <StaggerItem
              key={metric.label}
              y={22}
              blur={8}
              className="border-t border-soft-white/25 pt-5 sm:pt-6"
            >
              <CountUpMetric
                value={metric.value}
                className="font-metric text-metric text-soft-white"
              />
              <BlurReveal delay={0.12} y={10} blur={4} className="mt-4 flex items-baseline justify-between gap-3">
                <span className="font-body text-sm font-semibold text-soft-white">
                  {metric.label}
                </span>
                <span className="font-body text-xs text-cream/75 text-right">
                  {metric.context}
                </span>
              </BlurReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </PageContainer>

      {/* Moving Bottom Capability Ticker */}
      <div
        className="bg-cream border-y border-border-warm py-3.5 sm:py-4 overflow-hidden select-none"
        aria-label="G8G Media core capabilities"
      >
        <div className="flex w-max items-center animate-industry-marquee">
          {tickerLoop.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center shrink-0">
              <span className="font-display text-xl sm:text-2xl md:text-[28px] font-extrabold uppercase tracking-[0.02em] text-ink whitespace-nowrap px-4 sm:px-6">
                {item}
              </span>
              <span
                className="text-brand-orange text-xs sm:text-sm leading-none"
                aria-hidden="true"
              >
                &#9670;
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
