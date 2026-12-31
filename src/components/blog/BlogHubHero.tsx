'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Play, Pause } from 'lucide-react'

const RIBBON_LOGOS = [
  {
    name: 'Giordano',
    src: '/images/logos/giordano.png',
    invertOnLight: true,
  },
  {
    name: 'Welcome Hotel by ITC',
    src: '/images/logos/welcome-hotel-itc.png',
    invertOnLight: false,
  },
  {
    name: 'The Shawarma Factory',
    src: '/images/logos/the-shawarma-factory.png',
    invertOnLight: false,
  },
  {
    name: 'Make Your Trip',
    src: '/images/logos/make-your-trip.png',
    invertOnLight: false,
  },
  {
    name: 'Billionaire Rubaab',
    src: '/images/logos/billionaire-rubaab.png',
    invertOnLight: false,
  },
  {
    name: 'MyNaksh',
    src: '/images/logos/mynaksh.png',
    invertOnLight: false,
  },
  {
    name: 'Project Set',
    src: '/images/logos/projectset.png',
    invertOnLight: false,
  },
]

export function BlogHubHero() {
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
    <section className="pt-14 pb-10 sm:pt-20 sm:pb-14">
      <div className="mx-auto w-[min(100%-32px,1040px)] text-center">
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111111] leading-[1.08] max-w-2xl mx-auto">
          We Make Brands Impossible to Ignore.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#62616A] max-w-xl mx-auto leading-relaxed">
          Editorial notes, case studies, and production insights from G8G Media across video production, 3D Animation, AI-assisted visuals, and brand growth.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-[#111111] hover:bg-[#262626] text-white text-xs font-medium px-4 py-2.5 transition-colors"
          >
            Start a Project
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center justify-center rounded-lg bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] text-[#111111] text-xs font-medium px-4 py-2.5 transition-colors"
          >
            View Case Studies
          </Link>
        </div>

        {/* Dark Showcase Reel Container (Reference 1 Section 1) */}
        <div className="mt-10 mx-auto max-w-[760px] rounded-2xl bg-[#111111] p-3 sm:p-4 shadow-[0_12px_36px_rgba(17,18,21,0.12)]">
          <div className="flex items-center justify-between px-2 pb-2.5 text-[11px] text-white/75 font-medium">
            <span>G8G Media Showreel</span>
            <span>Commercials · 3D animation · AI Visuals</span>
          </div>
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
              aria-label="G8G Media portfolio showreel"
            />
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause showreel' : 'Play showreel'}
              className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/10 transition-colors"
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent text-white shadow-lg">
                {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
              </span>
            </button>
          </div>
        </div>

        {/* Floating Logo Ribbon */}
        <div className="mt-4 mx-auto max-w-[760px] rounded-xl bg-white border border-[#E5E7EB] py-3.5 px-4 overflow-hidden relative">
          <p className="text-[11px] font-medium text-[#62616A] mb-3">
            Selected productions &amp; brand concepts
          </p>

          <div className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10"
              aria-hidden="true"
            />

            <motion.div
              className="flex w-max items-center"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
            >
              {[0, 1].map((dupIdx) => (
                <div key={dupIdx} className="flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10 shrink-0" aria-hidden={dupIdx > 0}>
                  {RIBBON_LOGOS.map((logo) => (
                    <div
                      key={`${dupIdx}-${logo.name}`}
                      className="flex items-center justify-center h-9 sm:h-10 shrink-0 opacity-85 hover:opacity-100 transition-opacity"
                    >
                      <img
                        src={logo.src}
                        alt={dupIdx === 0 ? logo.name : ''}
                        className={`h-7 sm:h-8 w-auto max-w-[120px] object-contain ${
                          logo.invertOnLight ? 'brightness-0' : ''
                        }`}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
