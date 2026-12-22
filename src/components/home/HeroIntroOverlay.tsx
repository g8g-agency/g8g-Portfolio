'use client'

import React from 'react'

export type HeroIntroPhase = 'intro' | 'curtain' | 'reveal' | 'done'

interface HeroIntroOverlayProps {
  phase: HeroIntroPhase
  progress?: number
}

export function HeroIntroOverlay({ phase }: HeroIntroOverlayProps) {
  if (phase === 'done') return null

  const curtainsOpen = phase === 'curtain' || phase === 'reveal'
  const showCenterpiece = phase === 'intro'

  return (
    <>
      <noscript>
        <style>{`.g8g-intro-overlay{display:none!important}`}</style>
      </noscript>

      <div
        className={`g8g-intro-overlay fixed inset-0 z-[60] overflow-hidden ${
          curtainsOpen ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
        aria-hidden="true"
      >
        {/* Left Curtain Panel */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 will-change-transform"
          style={{
            background:
              'radial-gradient(circle at 100% 52%, #FF6B0A 0%, #FF4800 45%, #EA3D00 100%)',
            transform: curtainsOpen ? 'translate3d(-100%, 0, 0)' : 'translate3d(0, 0, 0)',
            transition: 'transform 850ms cubic-bezier(0.77, 0, 0.175, 1)',
          }}
        />

        {/* Right Curtain Panel */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 will-change-transform"
          style={{
            background:
              'radial-gradient(circle at 0% 52%, #FF6B0A 0%, #FF4800 45%, #EA3D00 100%)',
            transform: curtainsOpen ? 'translate3d(100%, 0, 0)' : 'translate3d(0, 0, 0)',
            transition: 'transform 850ms cubic-bezier(0.77, 0, 0.175, 1)',
          }}
        />

        {/* Center Sculpted Glowing Figure-8 Loader */}
        <div
          className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-6 transition-all duration-300 ease-out ${
            showCenterpiece ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          {/* Warm ambient halo behind the 8 */}
          <div
            className="pointer-events-none absolute h-72 w-72 sm:h-80 sm:w-80 rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,214,120,0.55) 0%, rgba(255,116,23,0.28) 45%, transparent 72%)',
            }}
          />

          {/* 3D Luminous Ribbon Figure-8 */}
          <div className="relative flex flex-col items-center">
            <svg
              viewBox="0 0 180 260"
              className="g8g-eight-float relative h-40 w-28 sm:h-48 sm:w-32"
              fill="none"
            >
              <defs>
                {/* Main sculpted golden-amber ribbon gradient */}
                <linearGradient id="g8gEightBase" x1="25" y1="20" x2="155" y2="240" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF4D2" />
                  <stop offset="22%" stopColor="#FFC759" />
                  <stop offset="50%" stopColor="#FF8811" />
                  <stop offset="78%" stopColor="#FFB845" />
                  <stop offset="100%" stopColor="#FFE8AE" />
                </linearGradient>

                {/* Upper-left & lower-right bright specular face */}
                <linearGradient id="g8gEightHighlight" x1="20" y1="30" x2="160" y2="230" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="30%" stopColor="#FFE6A3" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#FF7A00" stopOpacity="0.15" />
                  <stop offset="75%" stopColor="#FFE8AC" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
                </linearGradient>

                {/* Deep warm shadow for ribbon twist crossover */}
                <linearGradient id="g8gEightShadow" x1="90" y1="70" x2="90" y2="190" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D94500" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#B83200" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#D94500" stopOpacity="0.1" />
                </linearGradient>

                {/* Crisp outer rim glow */}
                <linearGradient id="g8gEightRim" x1="0" y1="0" x2="180" y2="260" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#FFD07B" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FFFDF5" stopOpacity="0.95" />
                </linearGradient>
              </defs>

              {/* Soft inner depth under-stroke */}
              <path
                d="M90 128 C52 104 34 86 34 58 C34 30 58 14 90 14 C122 14 146 30 146 58 C146 86 128 104 90 128 Z M90 128 C128 152 146 170 146 198 C146 226 122 242 90 242 C58 242 34 226 34 198 C34 170 52 152 90 128 Z"
                stroke="url(#g8gEightShadow)"
                strokeWidth="28"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Primary 3D sculpted amber-gold ribbon */}
              <path
                d="M90 128 C52 104 34 86 34 58 C34 30 58 14 90 14 C122 14 146 30 146 58 C146 86 128 104 90 128 Z M90 128 C128 152 146 170 146 198 C146 226 122 242 90 242 C58 242 34 226 34 198 C34 170 52 152 90 128 Z"
                stroke="url(#g8gEightBase)"
                strokeWidth="22"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Beveled specular highlight facet */}
              <path
                d="M90 128 C52 104 34 86 34 58 C34 30 58 14 90 14 C122 14 146 30 146 58 C146 86 128 104 90 128 Z M90 128 C128 152 146 170 146 198 C146 226 122 242 90 242 C58 242 34 226 34 198 C34 170 52 152 90 128 Z"
                stroke="url(#g8gEightHighlight)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Animated luminous light-trace sweeping around the 8 */}
              <path
                d="M90 128 C52 104 34 86 34 58 C34 30 58 14 90 14 C122 14 146 30 146 58 C146 86 128 104 90 128 Z M90 128 C128 152 146 170 146 198 C146 226 122 242 90 242 C58 242 34 226 34 198 C34 170 52 152 90 128 Z"
                stroke="url(#g8gEightRim)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="g8g-loop-trace"
              />
            </svg>

            {/* Warm horizontal floor light reflection beneath the 8 */}
            <div
              className="g8g-floor-pulse -mt-1 h-4 w-44 sm:w-56 rounded-full blur-md pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255,248,220,0.95) 0%, rgba(255,180,68,0.6) 42%, rgba(255,90,0,0) 76%)',
              }}
            />
          </div>
        </div>
      </div>
    </>
  )
}
