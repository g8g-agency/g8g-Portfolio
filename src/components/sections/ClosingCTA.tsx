'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'
import { BlurReveal } from '../motion/BlurReveal'
import { TextReveal } from '../motion/TextReveal'
import { CONTACT_EMAIL } from '@/lib/siteConfig'

interface ClosingCTAProps {
  headline?: string
  supportingCopy?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
}

/**
 * ClosingCTA – Cohesive soft pink-lavender-coral editorial CTA banner.
 */
export function ClosingCTA({
  headline = 'Ready to Build Your Brand Online?',
  supportingCopy = "Share what you're building or growing. We'll help shape the right approach across social media management, creative content, video and 3D animation, or brand strategy.",
  primaryLabel = 'Start a Project',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
}: ClosingCTAProps) {
  return (
    <section className="py-12 md:py-16 bg-soft-white relative overflow-hidden" aria-labelledby="cta-heading">
      <PageContainer>
        {/* Main Brand Gradient Banner */}
        <BlurReveal y={24} blur={8}>
          <div
            className="relative rounded-[28px] border border-brand-burnt/20 bg-brand-hero overflow-hidden p-7 sm:p-10 md:p-12 shadow-card flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            {/* Left: Headline + Body */}
            <div className="flex flex-col items-start text-left relative z-10 max-w-2xl">
              <TextReveal
                id="cta-heading"
                as="h2"
                segments={[{ text: headline }]}
                className="font-display text-display-xl font-bold text-soft-white tracking-[-0.02em] leading-[0.98] mb-3"
              />

              <BlurReveal delay={0.12} y={14} blur={6}>
                <p className="font-body text-cream/90 text-sm md:text-base leading-relaxed max-w-xl">
                  {supportingCopy}
                </p>
              </BlurReveal>
            </div>

            {/* Right: Primary Button + Optional Secondary or Email Link */}
            <BlurReveal delay={0.18} y={14} blur={6} className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3.5 shrink-0 relative z-10 w-full sm:w-auto">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 bg-ink text-soft-white font-body text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-[#2A201B] active:scale-95 transition-all shadow-sm group w-full sm:w-auto"
              >
                <span>{primaryLabel}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              {secondaryLabel && secondaryHref ? (
                <Link
                  href={secondaryHref}
                  className="font-body text-xs text-cream/90 hover:text-white font-medium transition-colors underline decoration-cream/40 underline-offset-4"
                >
                  {secondaryLabel}
                </Link>
              ) : (
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-body text-xs text-cream/90 hover:text-white font-medium transition-colors underline decoration-cream/40 underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
              )}
            </BlurReveal>
          </div>
        </BlurReveal>
      </PageContainer>
    </section>
  )
}
