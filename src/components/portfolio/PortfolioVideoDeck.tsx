'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'
import { Eyebrow } from '../ui/Eyebrow'
import { Button } from '../ui/Button'
import { BlurReveal } from '../motion/BlurReveal'
import { TextReveal } from '../motion/TextReveal'
import { StaggerContainer, StaggerItem } from '../motion/StaggerContainer'
import { Project, projects as defaultProjects } from '@/data/projects'

interface PortfolioVideoDeckProps {
  projects?: Project[]
}

const FAN_SLOTS = [
  'lg:-rotate-[8deg] lg:translate-y-7 lg:z-10',
  'lg:-rotate-[4deg] lg:translate-y-2 lg:z-20',
  'lg:rotate-0 lg:-translate-y-2 lg:z-30',
  'lg:rotate-[4deg] lg:translate-y-2 lg:z-20',
  'lg:rotate-[8deg] lg:translate-y-7 lg:z-10',
] as const

const BADGE_VARIANTS = [
  'bg-cream text-ink border-border-warm',
  'bg-soft-white text-ink border-border-warm',
  'bg-ink text-soft-white border-ink/20',
  'bg-brand-orange text-white border-brand-orange/20',
  'bg-cream text-ink border-border-warm',
] as const

function extractMuxPlaybackId(project: Project): string | undefined {
  if (project.playbackId) return project.playbackId
  if (project.videoUrl && project.videoUrl.includes('stream.mux.com/')) {
    const match = project.videoUrl.match(/stream\.mux\.com\/([^.?/]+)/)
    if (match?.[1]) return match[1]
  }
  return undefined
}

function getPosterUrl(project: Project): string {
  if (project.thumbnail) return project.thumbnail
  const playbackId = extractMuxPlaybackId(project)
  if (playbackId) {
    return `https://image.mux.com/${playbackId}/thumbnail.webp?time=2&width=720&height=1120&fit_mode=smartcrop`
  }
  return '/images/showcase/thumb-loop-10.png'
}

interface HoverVideoCardProps {
  project: Project
  index: number
  isFanCard?: boolean
}

function HoverVideoCard({ project, index, isFanCard = false }: HoverVideoCardProps) {
  const [isActive, setIsActive] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const playbackId = extractMuxPlaybackId(project)
  const streamUrl = playbackId
    ? `https://stream.mux.com/${playbackId}.m3u8`
    : project.videoUrl
  const poster = getPosterUrl(project)

  useEffect(() => {
    if (!isActive || !streamUrl) {
      setIsPlaying(false)
      return
    }

    const video = videoRef.current
    if (!video) return

    let hlsInstance: { destroy: () => void } | null = null
    let cancelled = false

    video.muted = true
    video.defaultMuted = true

    const attemptPlay = () => {
      if (cancelled || !video) return
      const p = video.play()
      if (p !== undefined) {
        p.then(() => {
          if (!cancelled) setIsPlaying(true)
        }).catch(() => {})
      }
    }

    if (streamUrl.endsWith('.m3u8')) {
      import('hls.js')
        .then(({ default: Hls }) => {
          if (cancelled || !video) return
          if (Hls.isSupported()) {
            const hls = new Hls({
              enableWorker: true,
              capLevelToPlayerSize: true,
              startLevel: -1,
              maxMaxBufferLength: 10,
              maxBufferSize: 5 * 1000 * 1000,
            })
            hlsInstance = hls
            hls.attachMedia(video)
            hls.on(Hls.Events.MEDIA_ATTACHED, () => {
              if (!cancelled) hls.loadSource(streamUrl)
            })
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
              if (!cancelled) attemptPlay()
            })
          } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = streamUrl
            attemptPlay()
          }
        })
        .catch(() => {
          if (!cancelled && video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = streamUrl
            attemptPlay()
          }
        })
    } else {
      video.src = streamUrl
      attemptPlay()
    }

    return () => {
      cancelled = true
      setIsPlaying(false)
      if (hlsInstance) {
        hlsInstance.destroy()
        hlsInstance = null
      }
      if (video) {
        video.pause()
        video.removeAttribute('src')
        video.load()
      }
    }
  }, [isActive, streamUrl])

  const fanClasses = isFanCard
    ? `${FAN_SLOTS[index % FAN_SLOTS.length]} lg:-mx-1 xl:-mx-1.5 lg:hover:z-40 lg:hover:rotate-0 lg:hover:-translate-y-3 lg:hover:scale-[1.04]`
    : ''

  const badgeVariant = BADGE_VARIANTS[index % BADGE_VARIANTS.length]

  return (
    <Link
      href={`/work/${project.slug}`}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      className={`group relative block overflow-hidden rounded-[22px] sm:rounded-[26px] bg-ink border transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
        isActive
          ? 'border-brand-orange shadow-[0_24px_48px_rgba(23,20,17,0.22)]'
          : 'border-border-warm/80 shadow-[0_14px_34px_rgba(23,20,17,0.12)]'
      } ${
        isFanCard
          ? `w-[216px] xl:w-[248px] aspect-[9/14] shrink-0 ${fanClasses}`
          : 'w-[72vw] max-w-[270px] sm:w-[240px] aspect-[9/14] shrink-0 snap-center'
      }`}
      aria-label={`View ${project.title} case study`}
    >
      {/* Poster Image (lightweight default state) */}
      <img
        src={poster}
        alt={project.title}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          isActive && isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Video mounted ONLY while hovered or focused */}
      {isActive && streamUrl && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Subtle top-right glassmorphic hover play indicator */}
      <div
        className={`absolute top-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md border transition-all duration-200 ${
          isActive
            ? 'bg-brand-orange border-white/30 text-white scale-100 opacity-100'
            : 'bg-ink/45 border-white/20 text-soft-white scale-95 opacity-90 group-hover:opacity-100'
        }`}
        aria-hidden="true"
      >
        <Play size={13} className="fill-current ml-0.5" />
      </div>

      {/* Bottom readability scrim */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent"
        aria-hidden="true"
      />

      {/* Floating Speech-Bubble / Pill Tag + Project Title */}
      <div className="relative z-10 flex h-full flex-col justify-end p-4 sm:p-5">
        <div
          className={`mb-2.5 inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-body font-bold tracking-tight shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 whitespace-nowrap max-w-full ${badgeVariant}`}
        >
          <span className="truncate">{project.categoryLabel}</span>
          {project.duration ? (
            <span className="opacity-75 font-semibold shrink-0">· {project.duration}</span>
          ) : null}
        </div>

        <h3 className="font-display text-2xl sm:text-[26px] font-bold uppercase leading-[0.98] tracking-[-0.015em] text-soft-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
          {project.title}
        </h3>
      </div>
    </Link>
  )
}

/**
 * PortfolioVideoDeck – Fanned 5-card vertical portfolio video showcase.
 * Displays lightweight posters by default and plays video strictly on hover/focus.
 */
export function PortfolioVideoDeck({ projects }: PortfolioVideoDeckProps) {
  const sourceProjects = projects && projects.length > 0 ? projects : defaultProjects
  const displayProjects = sourceProjects
    .filter((p) => p.status === 'published')
    .slice(0, 5)

  return (
    <section
      id="work"
      className="bg-soft-white py-14 sm:py-20 overflow-hidden"
      aria-labelledby="portfolio-deck-heading"
    >
      <PageContainer>
        <div className="mx-auto max-w-2xl text-center">
          <BlurReveal y={14} blur={6}>
            <Eyebrow className="justify-center">Portfolio Showcase</Eyebrow>
          </BlurReveal>
          <TextReveal
            id="portfolio-deck-heading"
            as="h2"
            segments={[{ text: 'Work That Moves' }]}
            className="mt-3 font-display text-display-xl font-bold text-ink uppercase tracking-[-0.02em]"
          />
          <BlurReveal delay={0.14} y={16} blur={6}>
            <p className="mt-3 font-body text-sm sm:text-base text-warm-grey leading-relaxed">
              Hover any reel to preview the film, or open the full case study.
            </p>
          </BlurReveal>
        </div>

        {/* Desktop: Fanned 5-Card Arc */}
        <StaggerContainer
          staggerSec={0.075}
          className="hidden lg:flex items-center justify-center pt-14 pb-12 px-4"
        >
          {displayProjects.map((project, idx) => (
            <StaggerItem key={project.id || project.slug} y={28} blur={8}>
              <HoverVideoCard
                project={project}
                index={idx}
                isFanCard
              />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Mobile / Tablet: Horizontal Snap Strip */}
        <StaggerContainer
          staggerSec={0.06}
          className="lg:hidden mt-8 -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {displayProjects.map((project, idx) => (
            <StaggerItem key={project.id || project.slug} y={16} blur={4} className="shrink-0">
              <HoverVideoCard
                project={project}
                index={idx}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <BlurReveal delay={0.18} y={14} blur={6} className="mt-4 sm:mt-6 flex justify-center">
          <Button to="/work" variant="primary" size="md">
            <span>Explore All Case Studies</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </BlurReveal>
      </PageContainer>
    </section>
  )
}
