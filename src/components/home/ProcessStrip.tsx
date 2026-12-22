'use client'

import React from 'react'
import { Compass, FileText, Film, Share2 } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'
import { BlurReveal } from '../motion/BlurReveal'
import { TextReveal } from '../motion/TextReveal'
import { MaskReveal } from '../motion/MaskReveal'

interface ProcessStep {
  step: string
  name: string
  description: string
  image: string
  imageAlt: string
  icon: React.ComponentType<{ size?: number; className?: string }>
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    name: 'Discover & Brand Audit',
    description:
      'We study your audience, category competitors, Instagram and LinkedIn positioning, and commercial goals to establish a clear creative brief.',
    image: '/images/showcase/studio-team-full.png',
    imageAlt: 'G8G Media team collaborating on brand strategy and creative research',
    icon: Compass,
  },
  {
    step: '02',
    name: 'Creative Direction & Scripting',
    description:
      'We shape the narrative concept, shot lists, scripts, visual references, and storyboards so every frame aligns with your brand identity.',
    image: '/images/showcase/services-hero-camera.png',
    imageAlt: 'Cinema camera rig prepared for G8G Media creative direction and filming',
    icon: FileText,
  },
  {
    step: '03',
    name: 'Production, 3D CGI & AI Visuals',
    description:
      'From live-action brand films and product commercials to 3D CGI animation and AI-assisted visuals, we direct, shoot, edit, and grade in-house.',
    image: '/images/showcase/hero-studio-orange.jpg',
    imageAlt: 'G8G Media orange-lit creative production studio',
    icon: Film,
  },
  {
    step: '04',
    name: 'Deliver & Channel Growth',
    description:
      'We export platform-ready masters for web, paid campaigns, Instagram Reels, and LinkedIn, supporting consistent publishing and brand growth.',
    image: '/images/showcase/studio-team-animated.jpg',
    imageAlt: 'G8G Media creative production and social media delivery workflow',
    icon: Share2,
  },
]

/**
 * ProcessStrip – Vertical timeline with alternating Info Card + Studio Image Card
 * styled in the G8G Media warm cream, soft white, ink, and brand-orange system.
 */
export function ProcessStrip() {
  return (
    <section
      id="pipeline"
      aria-labelledby="process-heading"
      className="py-16 sm:py-24 bg-soft-white overflow-hidden scroll-mt-24"
    >
      <PageContainer>
        {/* Centered Section Intro */}
        <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
          <BlurReveal y={14} blur={6}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-4 py-1.5 font-body text-label font-bold uppercase tracking-[0.16em] text-brand-burnt">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              Our Process
            </span>
          </BlurReveal>

          <TextReveal
            id="process-heading"
            as="h2"
            segments={[
              { text: 'Brief To' },
              { text: 'Growth', className: 'text-brand-orange' },
            ]}
            className="mt-4 font-display text-display-xl font-bold tracking-[-0.02em] text-ink leading-[0.98]"
          />

          <BlurReveal delay={0.14} y={16} blur={6}>
            <p className="mt-3.5 font-body text-sm sm:text-base text-warm-grey leading-relaxed">
              A structured four-stage creative production and social media workflow designed
              for clarity, visual craft, and consistent brand presence.
            </p>
          </BlurReveal>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mx-auto max-w-5xl">
          {/* Center vertical timeline rail (desktop) */}
          <div
            className="hidden md:block absolute left-1/2 top-8 bottom-8 w-[2px] -translate-x-1/2 bg-border-warm"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10 sm:gap-12 md:gap-14">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon
              const infoFirstOnDesktop = idx % 2 === 0

              const infoCard = (
                <BlurReveal delay={0.04} y={24} blur={8}>
                  <div className="relative overflow-hidden rounded-2xl border border-border-warm bg-white p-6 sm:p-8 shadow-card transition-shadow duration-300 hover:shadow-card-hover">
                    {/* Subtle oversized step number */}
                    <span
                      className="pointer-events-none select-none absolute top-3 right-5 font-metric text-6xl sm:text-7xl font-extrabold text-cream leading-none"
                      aria-hidden="true"
                    >
                      {item.step}
                    </span>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange text-white shadow-sm">
                          <Icon size={20} aria-hidden="true" />
                        </div>
                        <span className="md:hidden font-body text-xs font-bold uppercase tracking-[0.14em] text-brand-burnt">
                          Step {item.step}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl sm:text-[28px] font-bold text-ink leading-[1.06] tracking-[-0.015em]">
                        {item.name}
                      </h3>

                      <p className="mt-2.5 font-body text-sm sm:text-[15px] text-warm-grey leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </BlurReveal>
              )

              const imageCard = (
                <MaskReveal delay={0.1}>
                  <div className="group overflow-hidden rounded-2xl border border-border-warm bg-cream shadow-card aspect-[16/10]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </MaskReveal>
              )

              return (
                <div
                  key={item.step}
                  className="relative grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] items-center gap-5 md:gap-6"
                >
                  {/* Left Slot */}
                  <div className={infoFirstOnDesktop ? 'md:order-1' : 'md:order-3'}>
                    {infoCard}
                  </div>

                  {/* Center Timeline Node */}
                  <div
                    className="hidden md:flex md:order-2 items-center justify-center relative z-10"
                    aria-hidden="true"
                  >
                    <span className="h-4 w-4 rounded-full bg-brand-orange ring-4 ring-soft-white shadow-[0_0_0_4px_rgba(241,90,10,0.18)]" />
                  </div>

                  {/* Right Slot */}
                  <div className={infoFirstOnDesktop ? 'md:order-3' : 'md:order-1'}>
                    {imageCard}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
