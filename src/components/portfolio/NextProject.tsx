import React from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'
import type { Project } from '@/data/projects'

interface NextProjectProps {
  nextProject: Project
  prevProject?: Project
  nextTeaser?: string
}

export function NextProject({ nextProject, prevProject, nextTeaser }: NextProjectProps) {
  const teaser = nextTeaser || nextProject.description

  return (
    <section
      className="py-12 md:py-16 relative border-y border-border-subtle bg-bg-subtle"
      aria-labelledby="next-project-heading"
    >
      <PageContainer>
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-display font-semibold text-text-muted hover:text-accent transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          {prevProject && prevProject.slug !== nextProject.slug && (
            <Link
              href={`/work/${prevProject.slug}`}
              className="inline-flex items-center gap-2 text-xs font-display font-semibold text-text-muted hover:text-text-primary transition-colors"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>Previous: {prevProject.title}</span>
            </Link>
          )}
        </div>

        {/* Full-Width Clickable Editorial Card */}
        <Link
          href={`/work/${nextProject.slug}`}
          className="group grid grid-cols-1 md:grid-cols-12 rounded-3xl bg-white border border-border-subtle hover:border-accent/40 shadow-card hover:shadow-card-hover overflow-hidden transition-all duration-300"
        >
          {/* Left: Next Project Visual */}
          <div className="md:col-span-5 relative aspect-video md:aspect-auto md:min-h-[240px] bg-bg-subtle overflow-hidden">
            {nextProject.thumbnail ? (
              <img
                src={nextProject.thumbnail}
                alt={`${nextProject.title} — ${nextProject.categoryLabel}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-bg-tint text-xs font-display font-semibold text-text-muted">
                {nextProject.categoryLabel}
              </div>
            )}

            {nextProject.duration && (
              <span className="absolute bottom-3 left-3 rounded-full bg-[#111111]/80 text-white text-[11px] font-body font-medium px-2.5 py-0.5 backdrop-blur-sm">
                {nextProject.duration}
              </span>
            )}
          </div>

          {/* Right: Editorial Details */}
          <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  Next Case Study
                </span>
                <span className="text-text-muted text-xs" aria-hidden="true">
                  ·
                </span>
                <span className="font-body text-xs text-text-muted">
                  {nextProject.categoryLabel}
                </span>
              </div>

              <h2
                id="next-project-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-text-primary group-hover:text-accent transition-colors tracking-tight"
              >
                {nextProject.title}
              </h2>

              <p className="mt-2.5 font-body text-sm sm:text-[15px] text-text-muted leading-relaxed line-clamp-2 max-w-2xl">
                {teaser}
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2 font-display text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">
              <span>View Case Study</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </div>
        </Link>
      </PageContainer>
    </section>
  )
}
