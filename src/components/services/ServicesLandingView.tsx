'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  Clapperboard,
  Instagram,
} from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { WavyDivider } from '@/components/common/WavyDivider'
import { ServiceFAQ } from '@/components/services/ServiceFAQ'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { mediaServices, processSteps } from '@/data/mediaServices'

const PRODUCTION_SERVICES = mediaServices.filter((s) => s.track === 'production')
const STRATEGY_SERVICES = mediaServices.filter((s) => s.track === 'strategy')

const PRODUCTION_VISUALS: Record<string, { src: string; alt: string }> = {
  'brand-films-commercials': {
    src: 'https://image.mux.com/xrGxtM42QXSKc2dsptj00KxWxth2E9z02u0159yloSnlU8/thumbnail.webp?time=12&width=1200&height=750&fit_mode=smartcrop',
    alt: 'Giordano commercial film frame by G8G Media',
  },
  'product-videos-explainers': {
    src: '/images/showcase/meraki-main.png',
    alt: 'Product video and UI explainer frame by G8G Media',
  },
  'cgi-animation': {
    src: 'https://image.mux.com/u9BqX02dLjNqoAMpiD8x00HJIgzftTI02IODOtlm4jX6wQ/thumbnail.webp?time=6&width=1200&height=750&fit_mode=smartcrop',
    alt: '3D animation and motion graphics showcase frame',
  },
  'ai-video-hybrid': {
    src: 'https://image.mux.com/4c00EjB2F01ZXuuBzcIFIKjkgriaqq5csYEWD6m68nOp4/thumbnail.webp?time=15&width=1200&height=750&fit_mode=smartcrop',
    alt: 'AI-assisted hospitality film frame for Welcome Hotel by ITC',
  },
  'short-form-reels': {
    src: 'https://image.mux.com/apm004xCrwZSbPpnto84DaNsCQ6Byxuk9MAAwG6uhzN00/thumbnail.webp?time=36&width=1200&height=750&fit_mode=smartcrop',
    alt: 'Short-form promotional food-review frame for The Shawarma Factory',
  },
}

const INDUSTRIES = [
  {
    name: 'Hospitality & Hotels',
    image:
      'https://image.mux.com/4c00EjB2F01ZXuuBzcIFIKjkgriaqq5csYEWD6m68nOp4/thumbnail.webp?time=8&width=900&height=1000&fit_mode=smartcrop',
    alt: 'Hospitality film frame for Welcome Hotel by ITC in Bodh Gaya',
  },
  {
    name: 'Real Estate & Architecture',
    image:
      'https://image.mux.com/IQyVun31Y119GINd5q37q6GqTw2S02WKH02u02rvlew02HI/thumbnail.webp?time=12&width=900&height=1000&fit_mode=smartcrop',
    alt: 'Real estate property marketing frame for Billionaire Rubaab',
  },
  {
    name: 'Food & Beverage',
    image:
      'https://image.mux.com/apm004xCrwZSbPpnto84DaNsCQ6Byxuk9MAAwG6uhzN00/thumbnail.webp?time=36&width=900&height=1000&fit_mode=smartcrop',
    alt: 'Food and beverage promotional frame for The Shawarma Factory',
  },
  {
    name: 'Travel & Tourism',
    image:
      'https://image.mux.com/ulLtlrBQzMMXjzrN00gkaeZKiL1Q012OxcP027QxeU00EDc/thumbnail.webp?time=16&width=900&height=1000&fit_mode=smartcrop',
    alt: 'Travel platform promotional video frame for Make Your Trip',
  },
  {
    name: 'Luxury & Lifestyle',
    image:
      'https://image.mux.com/xrGxtM42QXSKc2dsptj00KxWxth2E9z02u0159yloSnlU8/thumbnail.webp?time=19&width=900&height=1000&fit_mode=smartcrop',
    alt: 'Luxury watch advertisement frame for Giordano',
  },
  {
    name: 'Technology & Startups',
    image: '/images/showcase/meraki-main.png',
    alt: 'Technology and digital product motion frame',
  },
]

const STRATEGY_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'creative-direction': Clapperboard,
  'content-strategy': BarChart3,
  'social-management': Instagram,
}

export function ServicesLandingView() {
  const [activeProdIndex, setActiveProdIndex] = useState(0)

  const activeProd = PRODUCTION_SERVICES[activeProdIndex] || PRODUCTION_SERVICES[0]
  const activeProdVisual =
    PRODUCTION_VISUALS[activeProd.id] || PRODUCTION_VISUALS['brand-films-commercials']

  const handlePrevProd = () => {
    setActiveProdIndex((prev) => (prev === 0 ? PRODUCTION_SERVICES.length - 1 : prev - 1))
  }

  const handleNextProd = () => {
    setActiveProdIndex((prev) => (prev === PRODUCTION_SERVICES.length - 1 ? 0 : prev + 1))
  }

  return (
    <>
      {/* ── 1. CINEMATIC SPLIT HERO ─────────────────────────── */}
      <section
        className="relative overflow-hidden bg-white pt-10 pb-14 md:pt-14 md:pb-20"
        aria-labelledby="service-hero-heading"
      >
        {/* Subtle soft brand radial wash */}
        <div
          className="pointer-events-none absolute -top-24 left-0 w-[520px] h-[520px] rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, #FDF2FA 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Side */}
            <div className="lg:col-span-6 relative z-10">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-text-muted mb-3">
                OUR SERVICES
              </p>

              <h1
                id="service-hero-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-text-primary tracking-tight leading-[1.06]"
              >
                Creative Production &amp;
                <br />
                Digital <span className="text-accent">Brand Growth</span>
              </h1>

              <p className="mt-5 font-body text-base sm:text-lg text-text-muted leading-relaxed max-w-lg">
                Video, 3D animation, AI-assisted content and digital storytelling — combined with ongoing
                content strategy and Instagram &amp; LinkedIn management.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-dark-pill hover:bg-[#242429] text-white font-display text-sm font-semibold px-6 py-3.5 transition-colors shadow-sm group"
                >
                  <span>Request a Project</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/work"
                  className="inline-flex items-center justify-center rounded-full border border-border-subtle bg-white hover:bg-bg-subtle text-text-primary font-display text-sm font-semibold px-6 py-3.5 transition-colors"
                >
                  See Our Work
                </Link>
              </div>
            </div>

            {/* Right Side: Cinema Camera Production Visual */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div
                className="pointer-events-none absolute inset-0 rounded-full bg-radial from-[#FF2E79]/10 via-[#EE82FB]/8 to-transparent blur-2xl"
                aria-hidden="true"
              />
              <img
                src="/images/showcase/services-hero-camera.png"
                alt="G8G Media cinema camera rig and creative production visual"
                className="relative z-10 w-full max-w-[560px] h-auto object-contain drop-shadow-[0_22px_40px_rgba(17,17,17,0.10)]"
              />
            </div>
          </div>
        </PageContainer>
      </section>

      <WavyDivider index={0} />

      {/* ── 2. TWO MAJOR SERVICE ENTRY PANELS ───────────────── */}
      <section className="py-12 md:py-16 bg-white" aria-labelledby="two-ways-heading">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Intro */}
            <div className="lg:col-span-4">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-text-muted mb-2.5">
                WHAT WE DO
              </p>
              <h2
                id="two-ways-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight leading-[1.1]"
              >
                Two Ways We <span className="text-accent">Create Impact.</span>
              </h2>
            </div>

            {/* Right Two Large Image-Led Panels */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Panel 1: Production Deliverables */}
              <a
                href="#production-deliverables"
                className="group relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#111111] shadow-card flex items-end p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <img
                  src="https://image.mux.com/xrGxtM42QXSKc2dsptj00KxWxth2E9z02u0159yloSnlU8/thumbnail.webp?time=3&width=1000&height=650&fit_mode=smartcrop"
                  alt="Production deliverables commercial film visual"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 w-full flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                      Production
                      <br />
                      Deliverables
                    </h3>
                  </div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#111111] shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </a>

              {/* Panel 2: Strategy & Social Management */}
              <a
                href="#strategy-social"
                className="group relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#111111] shadow-card flex items-end p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <img
                  src="/images/showcase/meraki-main.png"
                  alt="Strategy and social media management visual"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[#FF2E79]/80 via-[#EE82FB]/55 to-[#111111]/45"
                  aria-hidden="true"
                />
                <div className="relative z-10 w-full flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                      Strategy &amp;
                      <br />
                      Social Management
                    </h3>
                  </div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#111111] shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </PageContainer>
      </section>

      <WavyDivider index={1} />

      {/* ── 3. DETAILED SERVICES: PRODUCTION DELIVERABLES ───── */}
      <section
        id="production-deliverables"
        className="py-14 md:py-20 bg-white scroll-mt-24"
        aria-labelledby="production-heading"
      >
        <PageContainer>
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
              <div className="inline-flex items-center justify-center gap-3 mb-2.5">
                <span className="hidden sm:block w-8 h-px bg-accent/40" aria-hidden="true" />
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Track 01 · Scoped Visual Assets
                </p>
                <span className="hidden sm:block w-8 h-px bg-accent/40" aria-hidden="true" />
              </div>
              <h2
                id="production-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight"
              >
                Production <span className="text-accent">Deliverables</span>
              </h2>
              <p className="mt-3 font-body text-sm sm:text-base text-text-muted leading-relaxed">
                High-impact video and visual content tailored to your brand, product, and audience.
              </p>
            </div>

            {/* Centered Pill Tabs Row */}
            <div
              className="flex flex-wrap items-center justify-center gap-2.5 mb-10 md:mb-12"
              role="tablist"
              aria-label="Production Deliverables"
            >
              {PRODUCTION_SERVICES.map((service, idx) => {
                const isActive = idx === activeProdIndex
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProdIndex(idx)}
                    className={`rounded-full px-4 py-2 font-display text-xs sm:text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? 'bg-accent text-white shadow-sm'
                        : 'bg-white text-text-primary border border-border-subtle hover:border-accent/40 hover:text-accent'
                    }`}
                  >
                    {service.title}
                  </button>
                )
              })}
            </div>

            {/* Balanced Two-Column Featured Content Stage */}
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Project / Service Visual */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#111111] shadow-card border border-border-subtle">
                  <img
                    src={activeProdVisual.src}
                    alt={activeProdVisual.alt}
                    className="w-full h-full object-cover object-center transition-all duration-300"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Right: Counter, Title, Description, Checklist, CTA + Prev/Next */}
              <div className="lg:col-span-6 flex flex-col">
                <span className="font-display text-xs font-bold tracking-[0.14em] text-accent tabular-nums">
                  {activeProd.number} / 0{PRODUCTION_SERVICES.length}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
                  {activeProd.title}
                </h3>
                <p className="mt-3 font-body text-sm sm:text-base text-text-muted leading-relaxed">
                  {activeProd.shortDesc}
                </p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {activeProd.deliverables.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2.5 font-body text-sm font-medium text-text-primary"
                    >
                      <Check size={15} className="text-accent shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex items-center justify-between gap-4">
                  <Link
                    href={`/contact?service=${activeProd.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-white font-display text-sm font-semibold px-6 py-3 transition-colors shadow-sm group"
                  >
                    <span>Explore Service</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handlePrevProd}
                      aria-label="Previous production deliverable"
                      className="w-10 h-10 rounded-full border border-border-subtle bg-white text-text-muted hover:border-accent hover:text-accent flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextProd}
                      aria-label="Next production deliverable"
                      className="w-10 h-10 rounded-full border border-accent bg-white text-accent hover:bg-accent hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Centered Progress Indicators */}
            <div className="mt-9 flex items-center justify-center gap-2" aria-label="Deliverable slide progress">
              {PRODUCTION_SERVICES.map((service, idx) => {
                const isActive = idx === activeProdIndex
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveProdIndex(idx)}
                    aria-label={`Select ${service.title}`}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      isActive ? 'w-10 bg-accent' : 'w-8 bg-border-subtle hover:bg-accent/40'
                    }`}
                  />
                )
              })}
            </div>
          </div>
        </PageContainer>
      </section>

      <WavyDivider index={2} />

      {/* ── 4. DETAILED SERVICES: STRATEGY & SOCIAL MANAGEMENT ── */}
      <section
        id="strategy-social"
        className="py-14 md:py-20 bg-white scroll-mt-24"
        aria-labelledby="strategy-heading"
      >
        <PageContainer>
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
              <div className="inline-flex items-center justify-center gap-3 mb-2.5">
                <span className="hidden sm:block w-8 h-px bg-accent/40" aria-hidden="true" />
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Track 02 · Brand Growth &amp; Social Presence
                </p>
                <span className="hidden sm:block w-8 h-px bg-accent/40" aria-hidden="true" />
              </div>
              <h2
                id="strategy-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight"
              >
                Strategy &amp; <span className="text-accent">Social Management</span>
              </h2>
              <p className="mt-3 font-body text-sm sm:text-base text-text-muted leading-relaxed">
                A focused content and social strategy that builds brand presence, engagement, and long-term growth.
              </p>
            </div>

            {/* Three equally sized centered cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {STRATEGY_SERVICES.map((service) => {
                const Icon = STRATEGY_ICONS[service.id] || Clapperboard
                return (
                  <div
                    key={service.id}
                    className="group rounded-2xl bg-[#FDF2FA] border border-[#F3DCEB] hover:border-accent/40 p-6 sm:p-7 flex flex-col items-center text-center justify-between transition-all duration-300"
                  >
                    <div className="flex flex-col items-center">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#F3DCEB] text-accent mb-4 shadow-xs">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-text-primary leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 font-body text-sm text-text-muted leading-relaxed">
                        {service.shortDesc}
                      </p>
                      <ul className="mt-5 pt-4 border-t border-[#F3DCEB] w-full flex flex-col items-center gap-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-text-primary"
                          >
                            <Check size={13} className="text-accent shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
                    >
                      <span>Discuss Service</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                )
              })}
            </div>
          </div>
        </PageContainer>
      </section>

      <WavyDivider index={3} />

      {/* ── 5. INDUSTRIES WE CREATE FOR (CONTINUOUS LOOP) ────── */}
      <section className="py-12 md:py-16 bg-bg-subtle overflow-hidden" aria-labelledby="industries-heading">
        <PageContainer>
          <p
            id="industries-heading"
            className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-text-muted mb-6"
          >
            INDUSTRIES WE CREATE FOR
          </p>
        </PageContainer>

        <div className="relative w-full overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-bg-subtle to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-bg-subtle to-transparent z-10"
            aria-hidden="true"
          />

          <div className="flex w-max animate-industry-marquee">
            {[0, 1, 2].map((copyIdx) => (
              <div
                key={copyIdx}
                className="flex shrink-0"
                aria-hidden={copyIdx > 0 ? 'true' : undefined}
              >
                {INDUSTRIES.map((ind) => (
                  <div
                    key={`${copyIdx}-${ind.name}`}
                    className="group relative w-[200px] sm:w-[225px] lg:w-[240px] shrink-0 mr-3 md:mr-3.5 h-56 sm:h-60 lg:h-64 overflow-hidden rounded-2xl lg:rounded-none lg:[clip-path:polygon(12%_0%,100%_0%,88%_100%,0%_100%)] bg-[#111111]"
                  >
                    <img
                      src={ind.image}
                      alt={copyIdx === 0 ? ind.alt : ''}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/30 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 h-full flex items-end p-4 lg:px-5 lg:pb-4">
                      <span className="font-display text-xs sm:text-sm font-bold text-white leading-snug">
                        {ind.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider index={4} />

      {/* ── 6. WORKFLOW — HORIZONTAL FOUR-STAGE TIMELINE ────── */}
      <section className="py-12 md:py-16 bg-white" aria-labelledby="process-heading">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-text-muted mb-2">
                OUR PROCESS
              </p>
              <h2
                id="process-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight leading-[1.1]"
              >
                From Idea
                <br />
                to <span className="text-accent">Impact.</span>
              </h2>
            </div>

            <div className="lg:col-span-8 relative">
              {/* Connecting horizontal line on tablet/desktop */}
              <div
                className="hidden sm:block absolute top-6 left-[10%] right-[10%] h-[1px] bg-accent/25 z-0"
                aria-hidden="true"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 relative z-10">
                {processSteps.map((step) => (
                  <div key={step.number} className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-bg-tint border border-accent/25 flex items-center justify-center font-display text-sm font-bold text-accent mb-3 shadow-sm">
                      {step.number}
                    </div>
                    <h3 className="font-display text-base font-bold text-text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-body text-xs text-text-muted leading-snug max-w-[160px]">
                      {step.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <WavyDivider index={5} />

      {/* ── 7. FAQ ACCORDION ────────────────────────────────── */}
      <ServiceFAQ />

      <WavyDivider index={6} />

      {/* ── 8. CLOSING CTA ──────────────────────────────────── */}
      <ClosingCTA
        headline="Ready to plan your next project?"
        supportingCopy="Share what you're building or growing. We'll help shape the right approach across social media management, creative content, video and 3D animation, or brand strategy."
        primaryLabel="Request a Project"
        primaryHref="/contact"
      />
    </>
  )
}
