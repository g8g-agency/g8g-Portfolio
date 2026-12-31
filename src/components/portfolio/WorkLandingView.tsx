'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { WavyDivider } from '@/components/common/WavyDivider'
import type { Project } from '@/data/projects'

interface WorkLandingViewProps {
  projects: Project[]
}

export function WorkLandingView({ projects }: WorkLandingViewProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [playing, setPlaying] = useState(false)

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <div className="bg-white">
      {/* 1. HERO + SHOWREEL + TRUSTED BY */}
      <section
        className="relative pt-12 pb-12 sm:pt-16 sm:pb-16 overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 10%, rgba(238, 130, 251, 0.22) 0%, rgba(255, 255, 255, 1) 75%)',
        }}
      >
        <div className="mx-auto w-[min(100%-32px,1040px)] text-center">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-3">
            SOCIAL MEDIA · CREATIVE CONTENT · BRAND GROWTH
          </p>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-text-primary leading-[1.08] max-w-2xl mx-auto">
            Creative Media &amp; Visuals
            <br />
            That Move{' '}
            <span className="gradient-text-brand">Brands Forward</span>
          </h1>

          <p className="mt-4 text-xs sm:text-sm text-text-muted max-w-md mx-auto leading-relaxed">
            Selected brand films, 3D Animation, AI-assisted visuals, and digital content built to help modern brands grow online.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-dark-pill hover:bg-[#242429] text-white font-display text-xs font-semibold px-5 py-2.5 transition-colors shadow-sm"
            >
              <span>Start a Project</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          {/* Showreel Frame */}
          <div className="mt-9 mx-auto max-w-[680px] rounded-2xl bg-[#111111] p-2 sm:p-2.5 shadow-[0_18px_45px_rgba(17,18,21,0.14)] border border-[#111111]">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black">
              <video
                ref={videoRef}
                src="/videos/showcase/loop-03.mp4"
                muted
                loop
                playsInline
                preload="none"
                poster="/images/showcase/terra-media.png"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className="w-full h-full object-cover"
                aria-label="G8G Media selected work showreel"
              />
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? 'Pause showreel' : 'Play showreel'}
                className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/5 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-14 h-10 rounded-xl bg-accent hover:bg-accent-hover text-white shadow-lg transition-colors">
                  {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <WavyDivider index={0} />

      {/* 2. LATEST PROJECTS (CMS-BACKED 3x2 GRID) */}
      <section className="py-12 sm:py-16" aria-labelledby="work-latest-projects-heading">
        <div className="mx-auto w-[min(100%-32px,1080px)]">
          <h2
            id="work-latest-projects-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111] text-center mb-8 sm:mb-10"
          >
            Latest Projects
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/work/${project.slug}`}
                className="group rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#EE82FB]/60 p-3.5 transition-all hover:shadow-[0_12px_30px_rgba(17,18,21,0.06)] flex flex-col"
              >
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#F3F4F6] border border-[#E9E6EB]">
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} — ${project.categoryLabel}`}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#62616A]">
                      {project.categoryLabel}
                    </div>
                  )}
                </div>

                <div className="pt-3.5 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[#111111] truncate">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#62616A] truncate">
                      {project.categoryLabel}
                    </p>
                  </div>
                  <span
                    className="shrink-0 text-[#62616A] group-hover:text-[#FF2E79] transition-colors"
                    aria-hidden="true"
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider index={1} />

      {/* 3. CLOSING CTA */}
      <ClosingCTA
        headline="Ready to Build Your Next Campaign?"
        supportingCopy="Share your goals across social media management, creative content, video production, 3D animation, or brand strategy."
        primaryLabel="Start a Project"
        primaryHref="/contact"
      />
    </div>
  )
}
