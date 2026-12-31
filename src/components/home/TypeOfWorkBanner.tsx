'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { VideoPlayer } from '../video/VideoPlayer'

interface WorkTypeCategory {
  id: string
  name: string
  projectTitle: string
  badgeLabel: string
  playbackId?: string
  videoLoop?: string
  poster?: string
}

const workTypeCategories: WorkTypeCategory[] = [
  {
    id: 'animation',
    name: '3D Animation & Motion',
    projectTitle: '3D Animation & Motion',
    badgeLabel: '4K 3D animation BREAKDOWN',
    playbackId: 'u9BqX02dLjNqoAMpiD8x00HJIgzftTI02IODOtlm4jX6wQ',
    poster:
      'https://image.mux.com/u9BqX02dLjNqoAMpiD8x00HJIgzftTI02IODOtlm4jX6wQ/thumbnail.webp?width=1920&height=1080&fit_mode=smartcrop',
  },
  {
    id: 'live-action',
    name: 'Live Action & Brand',
    projectTitle: 'Brand Films & Commercials',
    badgeLabel: 'ANAMORPHIC CINEMA',
    videoLoop: '/videos/showcase/loop-19.mp4',
    poster: '/images/showcase/terra-media.png',
  },
  {
    id: 'hybrid',
    name: 'AI & Hybrid Visuals',
    projectTitle: 'AI Video & Hybrid VFX',
    badgeLabel: 'HYBRID VFX COMPOSITE',
    playbackId: 'MP3DuFGuhTlLI8MyK8rHEzpb9evbHHMnGQTgxgSOJcE',
    poster:
      'https://image.mux.com/MP3DuFGuhTlLI8MyK8rHEzpb9evbHHMnGQTgxgSOJcE/thumbnail.webp?width=1920&height=1080&fit_mode=smartcrop',
  },
]

export function TypeOfWorkBanner() {
  const [activeTab, setActiveTab] = useState(0)
  const current = workTypeCategories[activeTab]

  return (
    <section
      className="py-6 sm:py-8 md:py-10 bg-white overflow-hidden"
      aria-label="Types of Work"
    >
      {/* Aligned to page container on left, bleeding cleanly to right edge */}
      <div className="w-full pl-[max(1rem,calc((100vw-1280px)/2+1rem))] sm:pl-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))] lg:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] xl:pl-[max(2rem,calc((100vw-1300px)/2+2rem))] pr-0">
        <div className="relative rounded-l-3xl sm:rounded-l-[36px] rounded-r-none overflow-hidden p-6 sm:p-10 md:p-12 lg:p-14 pr-6 sm:pr-10 md:pr-14 lg:pr-20 xl:pr-28 border-y border-l border-[#D659E8]/40 shadow-md bg-[#EE82FB] text-[#111111]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center max-w-[1300px]">
            {/* Left Column: 16:9 Video Player Card (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start w-full">
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-neutral-950 shadow-2xl border border-black/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full relative"
                  >
                    <VideoPlayer
                      playbackId={current.playbackId}
                      src={current.videoLoop}
                      poster={current.poster}
                      title={current.projectTitle}
                      aspect="16/9"
                      autoPlay={true}
                      loop={true}
                      muted={true}
                      badgeLabel={current.badgeLabel}
                      className="w-full h-full rounded-2xl border-none shadow-none"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Video Title & Quick Summary below player */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2 text-xs sm:text-[13px] text-[#111111]/75 font-body">
                <span className="font-medium text-[#111111]">
                  Featured: {current.projectTitle}
                </span>
                <span className="text-[#111111] font-semibold">4K Cinema Master</span>
              </div>
            </div>

            {/* Right Column: Interactive Category Selector (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-start pt-1">
              {/* Eyebrow Label with dark dash */}
              <div className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]/80 mb-2.5">
                <span className="w-4 h-[2px] bg-[#111111]" />
                <p>OUR CRAFT</p>
              </div>

              {/* Section Headline (36-40px desktop) */}
              <h2 className="font-display text-[26px] sm:text-[32px] lg:text-[38px] font-semibold text-[#111111] leading-[1.15] tracking-tight mb-3">
                Three Ways to Bring Ideas to Life.
              </h2>

              {/* Supporting Copy (17-18px desktop) */}
              <p className="font-body text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-[#111111]/85 font-normal mb-5 max-w-md">
                From photorealistic 3D animation to live-action filmmaking, we create visuals that make complex products easier to understand and compelling to watch.
              </p>

              {/* Interactive Category Selector Pills (15-16px desktop) */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-5" role="tablist">
                {workTypeCategories.map((cat, idx) => {
                  const isActive = activeTab === idx
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(idx)}
                      className={`font-display text-[13px] sm:text-[14px] lg:text-[15px] font-medium px-4 sm:px-5 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#111111] text-white shadow-sm'
                          : 'bg-white/80 hover:bg-white text-[#111111] hover:shadow-sm'
                      }`}
                    >
                      {cat.name}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
