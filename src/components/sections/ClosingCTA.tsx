'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'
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
  supportingCopy = "Share what you're building or growing. We'll help shape the right approach across social media management, creative content, video and CGI, or brand strategy.",
  primaryLabel = 'Start a Project',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
}: ClosingCTAProps) {
  return (
    <section className="py-12 md:py-16 bg-white relative overflow-hidden" aria-labelledby="cta-heading">
      <PageContainer>
        {/* Main Gradient Card */}
        <div
          className="relative rounded-[28px] border border-lavender/25 overflow-hidden p-7 sm:p-10 md:p-12 shadow-card flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          style={{
            background:
              'linear-gradient(135deg, #FCE5F3 0%, #F5DDFB 50%, #FFE8E4 100%)',
          }}
        >
          {/* Left: Headline + Body */}
          <div className="flex flex-col items-start text-left relative z-10 max-w-2xl">
            <h2
              id="cta-heading"
              className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary tracking-tight leading-[1.12] mb-3"
            >
              {headline}
            </h2>

            <p className="font-body text-text-muted text-sm md:text-[15px] leading-relaxed max-w-xl">
              {supportingCopy}
            </p>
          </div>

          {/* Right: Primary Button + Optional Secondary or Email Link */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3.5 shrink-0 relative z-10 w-full sm:w-auto">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 bg-dark-pill text-white font-display text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-[#242429] active:scale-95 transition-all shadow-sm group w-full sm:w-auto"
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
                className="font-body text-xs text-text-primary/80 hover:text-text-primary font-medium transition-colors underline decoration-black/25 underline-offset-4"
              >
                {secondaryLabel}
              </Link>
            ) : (
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-body text-xs text-text-muted hover:text-text-primary font-medium transition-colors underline decoration-black/25 underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
            )}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
