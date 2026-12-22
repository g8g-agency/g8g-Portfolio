'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { HeroIntroOverlay, type HeroIntroPhase } from './HeroIntroOverlay'

const FEATHERED_STUDIO_MASK =
  'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(180deg, transparent 0%, black 12%, black 100%)'

/**
 * PreloaderDelay — Change `3000` (ms) to adjust how long page scroll stays locked
 * during the curtain reveal animation (3000ms = 3 seconds).
 */
export const PRELOADER_DELAY_MS = 3000

const EASE_CINEMATIC = 'cubic-bezier(0.22, 1, 0.36, 1)'
const MEDIA_LETTERS = ['M', 'E', 'D', 'I', 'A'] as const

export function ShowcaseHero() {
  const [phase, setPhase] = useState<HeroIntroPhase>('intro')

  // PreloaderDelay: lock page scroll during the curtain reveal for PRELOADER_DELAY_MS
  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false
    try {
      seen = sessionStorage.getItem('g8g_intro_seen') === '1'
    } catch {
      seen = false
    }
    if (reduced || seen) return

    const scrollY = window.scrollY
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const lockScroll = () => {
      window.scrollTo(0, scrollY)
    }

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    window.addEventListener('scroll', lockScroll, { passive: false })

    const releaseTimer = window.setTimeout(() => {
      window.removeEventListener('scroll', lockScroll)
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      window.scrollTo(0, scrollY)
    }, PRELOADER_DELAY_MS)

    return () => {
      window.clearTimeout(releaseTimer)
      window.removeEventListener('scroll', lockScroll)
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }
  }, [])
  const [progress, setProgress] = useState(18)
  const [heroImgReady, setHeroImgReady] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const bgImgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    const isReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    setReducedMotion(isReduced)
    const alreadySeen = sessionStorage.getItem('g8g_intro_seen') === '1'

    if (isReduced || alreadySeen) {
      setProgress(100)
      setPhase('done')
      window.dispatchEvent(new CustomEvent('g8g-hero-phase', { detail: 'done' }))
      return
    }

    let cancelled = false
    const timers: number[] = []
    const startMs = performance.now()
    const MIN_INTRO_MS = 1050
    const MAX_WAIT_MS = 1650

    if (bgImgRef.current?.complete) {
      setHeroImgReady(true)
    }

    const progressInterval = window.setInterval(() => {
      if (cancelled) return
      const elapsed = performance.now() - startMs
      const ratio = Math.min(0.92, elapsed / MIN_INTRO_MS)
      setProgress((prev) => Math.max(prev, Math.round(18 + ratio * 74)))
    }, 60)

    const startRevealSequence = () => {
      if (cancelled) return
      window.clearInterval(progressInterval)
      setProgress(100)

      // Split curtains open immediately when ready; hero reveals concurrently without extra delay
      const t1 = window.setTimeout(() => {
        if (cancelled) return
        setPhase('curtain')
        window.dispatchEvent(new CustomEvent('g8g-hero-phase', { detail: 'curtain' }))

        const t2 = window.setTimeout(() => {
          if (cancelled) return
          setPhase('reveal')
          window.dispatchEvent(new CustomEvent('g8g-hero-phase', { detail: 'reveal' }))

          const t3 = window.setTimeout(() => {
            if (cancelled) return
            sessionStorage.setItem('g8g_intro_seen', '1')
            setPhase('done')
            window.dispatchEvent(new CustomEvent('g8g-hero-phase', { detail: 'done' }))
          }, 1550)
          timers.push(t3)
        }, 220)
        timers.push(t2)
      }, 120)
      timers.push(t1)
    }

    const readinessPromise = Promise.all([
      document.fonts?.ready?.catch(() => undefined) ?? Promise.resolve(),
      new Promise<void>((resolve) => {
        if (bgImgRef.current?.complete) {
          resolve()
          return
        }
        const check = window.setInterval(() => {
          if (bgImgRef.current?.complete) {
            window.clearInterval(check)
            resolve()
          }
        }, 50)
        const fallback = window.setTimeout(() => {
          window.clearInterval(check)
          resolve()
        }, MAX_WAIT_MS)
        timers.push(fallback)
      }),
    ])

    readinessPromise.then(() => {
      if (cancelled) return
      const elapsed = performance.now() - startMs
      const remaining = Math.max(0, MIN_INTRO_MS - elapsed)
      const tReady = window.setTimeout(startRevealSequence, remaining)
      timers.push(tReady)
    })

    return () => {
      cancelled = true
      window.clearInterval(progressInterval)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  const isRevealed = phase === 'reveal' || phase === 'done'
  const skipTransitions = reducedMotion || (phase === 'done' && heroImgReady)

  return (
    <>
      <HeroIntroOverlay phase={phase} progress={progress} />

      <section
        className="relative bg-[#FF5A00] overflow-hidden"
        aria-label="Introduction"
      >
        {/* Depth Plane 1: Static Warm Architectural Back-Light & Subtle Room Vignette */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
          style={{
            background: [
              'radial-gradient(ellipse 64% 58% at 50% 54%, rgba(255,158,72,0.36) 0%, rgba(255,90,0,0.08) 65%, transparent 100%)',
              'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 56%, rgba(140,34,4,0.24) 100%)',
            ].join(', '),
          }}
        />

        {/* Depth Plane 2: Completely Static Studio Environment */}
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden flex items-end justify-center"
          aria-hidden="true"
        >
          <div
            className="w-full h-full flex items-end justify-center"
            style={{
              transform: isRevealed ? 'scale(0.85)' : 'scale(0.90)',
              transformOrigin: 'center bottom',
              filter: isRevealed ? 'blur(0px)' : 'blur(6px)',
              opacity: isRevealed ? 1 : 0.78,
              transition: skipTransitions
                ? 'none'
                : `transform 900ms ${EASE_CINEMATIC}, filter 900ms ${EASE_CINEMATIC}, opacity 650ms ease-out`,
              maskImage: FEATHERED_STUDIO_MASK,
              WebkitMaskImage: FEATHERED_STUDIO_MASK,
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
          >
            <img
              ref={bgImgRef}
              src="/images/showcase/hero-studio-orange.jpg"
              alt=""
              onLoad={() => setHeroImgReady(true)}
              className="h-full w-full object-cover object-[center_58%] brightness-105 contrast-108 saturate-112"
              loading="eager"
              fetchPriority="high"
              width={1920}
              height={1080}
            />
          </div>
        </div>

        {/* Depth Plane 3: Directional Side Sunlight & Static Diagonal Window Streaks */}
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
          style={{
            opacity: isRevealed ? 1 : 0,
            transition: skipTransitions ? 'none' : `opacity 850ms ${EASE_CINEMATIC} 600ms`,
          }}
        >
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background:
                'radial-gradient(ellipse 68% 64% at 88% 14%, rgba(255,190,104,0.40) 0%, rgba(255,116,23,0.14) 46%, rgba(255,90,0,0) 78%)',
            }}
          />

          <div
            className="g8g-sunlight-breathe absolute -inset-x-24 -top-24 -bottom-16 mix-blend-screen"
            style={{
              transform: 'rotate(-24deg)',
              backgroundImage: [
                'linear-gradient(90deg,',
                'transparent 0%,',
                'rgba(255,176,84,0.28) 14%, transparent 21%,',
                'rgba(255,190,104,0.36) 32%, transparent 40%,',
                'rgba(255,168,72,0.30) 51%, transparent 59%,',
                'rgba(255,196,112,0.38) 68%, transparent 76%,',
                'rgba(255,170,76,0.28) 86%, transparent 94%)',
              ].join(' '),
            }}
          />
        </div>

        {/* Depth Plane 4: Ambient Occlusion & Natural Floor Contact Shadow */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
          style={{
            background: [
              'linear-gradient(180deg, rgba(255,116,23,0.03) 0%, rgba(255,90,0,0) 54%, rgba(154,38,6,0.34) 100%)',
              'radial-gradient(ellipse 75% 24% at 50% 96%, rgba(112,24,4,0.28) 0%, transparent 75%)',
            ].join(', '),
          }}
        />

        {/* Depth Plane 5: Sharp Foreground Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] flex flex-col justify-between min-h-[100svh] px-3 sm:px-6 md:px-8 lg:px-10 pt-24 sm:pt-28 lg:pt-[112px] pb-8 sm:pb-10 md:pb-12">
          {/* Oversized Condensed Brand Headline: full-width edge-to-edge on desktop */}
          <div className="w-full overflow-visible py-1">
            <p
              className="font-condensed font-extrabold uppercase text-[#FFF1DE] text-center whitespace-nowrap select-none tracking-[-0.025em] leading-[0.86] text-[clamp(3.25rem,17.2vw,4.75rem)] md:text-[clamp(6rem,20.8vw,21.5rem)] drop-shadow-[0_8px_24px_rgba(169,44,8,0.22)]"
              aria-hidden="true"
            >
              <span
                className="inline-block"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  filter: isRevealed ? 'blur(0px)' : 'blur(5px)',
                  transform: isRevealed ? 'translate3d(0,0,0)' : 'translate3d(0,12px,0)',
                  transition: skipTransitions
                    ? 'none'
                    : `opacity 520ms ${EASE_CINEMATIC} 80ms, filter 520ms ${EASE_CINEMATIC} 80ms, transform 520ms ${EASE_CINEMATIC} 80ms`,
                }}
              >
                G8G
              </span>
              <span className="inline-block whitespace-pre">{' '}</span>
              {MEDIA_LETTERS.map((letter, idx) => {
                const delayMs = 260 + idx * 200
                return (
                  <span
                    key={letter}
                    className="inline-block"
                    style={{
                      opacity: isRevealed ? 1 : 0,
                      filter: isRevealed ? 'blur(0px)' : 'blur(7px)',
                      transform: isRevealed
                        ? 'translate3d(0,0,0) scale(1)'
                        : 'translate3d(0,16px,0) scale(1.06)',
                      transition: skipTransitions
                        ? 'none'
                        : `opacity 520ms ${EASE_CINEMATIC} ${delayMs}ms, filter 520ms ${EASE_CINEMATIC} ${delayMs}ms, transform 520ms ${EASE_CINEMATIC} ${delayMs}ms`,
                    }}
                  >
                    {letter}
                  </span>
                )
              })}
            </p>
          </div>

          {/* Lower Two-Column Editorial Content */}
          <div className="mt-8 sm:mt-10 lg:mt-12 px-1 sm:px-2 lg:px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-end">
            {/* Left Column: Eyebrow + 3-Line Primary H1 */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <div
                className="inline-flex items-center gap-2 rounded-md border border-[#FFF1DE]/55 bg-[#C93B06]/50 px-3 py-1.5 mb-3.5 sm:mb-4"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  transform: isRevealed ? 'translate3d(0,0,0)' : 'translate3d(0,14px,0)',
                  transition: skipTransitions
                    ? 'none'
                    : `opacity 600ms ${EASE_CINEMATIC} 340ms, transform 600ms ${EASE_CINEMATIC} 340ms`,
                }}
              >
                <span className="h-1.5 w-1.5 rounded-[2px] bg-[#FFF1DE]" aria-hidden="true" />
                <p className="font-display text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFF1DE]">
                  STRATEGY. CREATIVITY. GROWTH.
                </p>
              </div>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[52px] xl:text-[58px] font-bold text-white leading-[0.98] tracking-[-0.028em] drop-shadow-[0_2px_12px_rgba(122,29,11,0.32)]"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  transform: isRevealed ? 'translate3d(0,0,0)' : 'translate3d(0,18px,0)',
                  transition: skipTransitions
                    ? 'none'
                    : `opacity 700ms ${EASE_CINEMATIC} 520ms, transform 700ms ${EASE_CINEMATIC} 520ms`,
                }}
              >
                Make Your
                <br />
                Next Move
                <br />
                Your Best One.
              </h1>
            </div>

            {/* Right Column: Supporting Copy + Two Plus-Icon CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start lg:pl-8">
              <p
                className="font-body font-medium text-sm sm:text-[15px] md:text-[16px] leading-[1.58] text-white max-w-xl mb-5 sm:mb-6 drop-shadow-[0_2px_12px_rgba(74,16,4,0.65)]"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  filter: isRevealed ? 'blur(0px)' : 'blur(4px)',
                  transform: isRevealed ? 'translate3d(0,0,0)' : 'translate3d(0,14px,0)',
                  transition: skipTransitions
                    ? 'none'
                    : `opacity 700ms ${EASE_CINEMATIC} 660ms, filter 700ms ${EASE_CINEMATIC} 660ms, transform 700ms ${EASE_CINEMATIC} 660ms`,
                }}
              >
                G8G Media brings brand strategy, distinctive creative content and
                performance-focused marketing together to help businesses stand out,
                reach the right people and grow.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {/* Primary CTA: Start Your Project */}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#FFF1DE] hover:bg-white text-[#17120F] font-display text-xs sm:text-sm font-semibold pl-4 pr-2 py-2 transition-colors duration-200 shadow-md group"
                  style={{
                    opacity: isRevealed ? 1 : 0,
                    transform: isRevealed ? 'translate3d(0,0,0)' : 'translate3d(0,14px,0)',
                    transition: skipTransitions
                      ? 'none'
                      : `opacity 650ms ${EASE_CINEMATIC} 780ms, transform 650ms ${EASE_CINEMATIC} 780ms`,
                  }}
                >
                  <span>Start Your Project</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#A92C08] text-[#FFF1DE] transition-transform duration-200 group-hover:scale-105">
                    <Plus size={15} strokeWidth={2.3} aria-hidden="true" />
                  </span>
                </Link>

                {/* Secondary CTA: Explore Our Work (transparent glass outline so studio bg shows through) */}
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-3 rounded-xl border border-[#FFF1DE]/80 bg-transparent hover:bg-white/10 text-white font-display text-xs sm:text-sm font-semibold pl-4 pr-2 py-2 transition-colors duration-200 group"
                  style={{
                    opacity: isRevealed ? 1 : 0,
                    transform: isRevealed ? 'translate3d(0,0,0)' : 'translate3d(0,14px,0)',
                    transition: skipTransitions
                      ? 'none'
                      : `opacity 650ms ${EASE_CINEMATIC} 880ms, transform 650ms ${EASE_CINEMATIC} 880ms`,
                  }}
                >
                  <span>Explore Our Work</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF1DE] text-[#17120F] transition-transform duration-200 group-hover:scale-105">
                    <Plus size={15} strokeWidth={2.3} aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
