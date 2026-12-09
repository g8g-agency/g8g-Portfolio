import React from 'react'
import Link from 'next/link'
import { ArrowLeft, MapPin } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'
import type { Project } from '@/data/projects'
import type { CaseStudyEnhancement } from '@/data/caseStudyEnhancements'

interface CaseStudyHeroProps {
  project: Project
  enhancement?: CaseStudyEnhancement
}

export function CaseStudyHero({ project, enhancement }: CaseStudyHeroProps) {
  const headline = enhancement?.heroHeadline || project.title
  const summary = enhancement?.heroSummary || project.description
  const serviceType = enhancement?.serviceType || project.format

  return (
    <section className="pt-24 md:pt-28 pb-10 md:pb-12 relative border-b border-border-subtle bg-white overflow-hidden">
      {/* Subtle approved brand radial tint */}
      <div
        className="pointer-events-none absolute -top-28 right-1/4 w-[480px] h-[480px] rounded-full opacity-[0.07]"
        style={{
          background: 'radial-gradient(circle, #EE82FB 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <PageContainer>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Back Link */}
          <div className="mb-6 flex justify-center">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-display font-semibold text-text-muted hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
            >
              <ArrowLeft size={14} />
              <span>Back to Selected Work</span>
            </Link>
          </div>

          {/* Category, Client, Service Type & Verified Location */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5">
            <span className="font-body text-xs font-semibold uppercase tracking-wider text-accent bg-bg-tint border border-accent/25 px-3 py-1 rounded-full">
              {project.categoryLabel}
            </span>

            {project.clientName && (
              <span className="font-body text-xs font-medium text-text-primary bg-bg-subtle border border-border-subtle px-3 py-1 rounded-full">
                Client: {project.clientName}
              </span>
            )}

            <span className="font-body text-xs font-medium text-text-muted bg-bg-subtle border border-border-subtle px-3 py-1 rounded-full">
              {serviceType}
            </span>

            {enhancement?.location && (
              <span className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-text-muted bg-bg-subtle border border-border-subtle px-3 py-1 rounded-full">
                <MapPin size={12} className="text-accent shrink-0" aria-hidden="true" />
                <span>{enhancement.location}</span>
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-text-primary tracking-tight leading-[1.1]">
            {headline}
          </h1>

          <p className="mt-4 font-body text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mx-auto">
            {summary}
          </p>

          {/* Company-Wide Credibility Metrics Bar */}
          <div className="mt-8 pt-6 border-t border-border-subtle grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <span className="font-display text-xl sm:text-2xl font-bold text-text-primary block">
                30+
              </span>
              <span className="font-body text-xs text-text-muted mt-1 block leading-snug">
                Video works created for local businesses
              </span>
            </div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-bold text-text-primary block">
                5
              </span>
              <span className="font-body text-xs text-text-muted mt-1 block leading-snug">
                Published portfolio case studies
              </span>
            </div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-bold text-text-primary block">
                5
              </span>
              <span className="font-body text-xs text-text-muted mt-1 block leading-snug">
                Industries in current public portfolio
              </span>
            </div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-bold text-accent block">
                2
              </span>
              <span className="font-body text-xs text-text-muted mt-1 block leading-snug">
                Social platforms managed: Instagram &amp; LinkedIn
              </span>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
