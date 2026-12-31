'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Check, Compass, FileText, Film, Share2 } from 'lucide-react'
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
  cardImage: string
  cardImageAlt: string
  cardTrimMargin?: boolean
  icon: React.ComponentType<{ size?: number; className?: string }>
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    name: 'Discover & Brand Audit',
    description:
      'We study your audience, category competitors, Instagram and LinkedIn positioning, and commercial goals to establish a clear creative brief.',
    image: '/images/process/step-01-discover.jpeg',
    imageAlt: 'G8G Media team mapping audience category, competitor research, and creative brief plan',
    cardImage: '/images/process/step-01-card.webp',
    cardImageAlt:
      '01 Discover & Brand Audit — We study your audience, category competitors, Instagram and LinkedIn positioning, and commercial goals to establish a clear creative brief.',
    icon: Compass,
  },
  {
    step: '02',
    name: 'Creative Direction & Scripting',
    description:
      'We shape the narrative concept, shot lists, scripts, visual references, and storyboards so every frame aligns with your brand identity.',
    image: '/images/process/step-02-direction.jpeg',
    imageAlt: 'G8G Media creative direction and scripting collaboration session',
    cardImage: '/images/process/step-02-card.png',
    cardImageAlt:
      '02 Creative Direction & Scripting — We shape the narrative concept, shot lists, scripts, visual references, and storyboards so every frame aligns with your brand identity.',
    cardTrimMargin: true,
    icon: FileText,
  },
  {
    step: '03',
    name: 'Production, 3D Animation & AI Visuals',
    description:
      'From live-action brand films and product commercials to 3D animation and AI-assisted visuals, we direct, shoot, edit, and grade in-house.',
    image: '/images/process/step-03-production.webp',
    imageAlt: 'G8G Media team collaborating on production, 3D Animation, and AI visuals',
    cardImage: '/images/process/step-03-card.webp',
    cardImageAlt:
      '03 Production, 3D Animation & AI Visuals — From live-action brand films and product commercials to 3D animation and AI-assisted visuals, we direct, shoot, edit, and grade in-house.',
    icon: Film,
  },
  {
    step: '04',
    name: 'Deliver & Channel Growth',
    description:
      'We export platform-ready masters for web, paid campaigns, Instagram Reels, and LinkedIn, supporting consistent publishing and brand growth.',
    image: '/images/process/step-04-deliver.webp',
    imageAlt: 'G8G Media team reviewing final deliverables and channel growth assets',
    cardImage: '/images/process/step-04-card.png',
    cardImageAlt:
      '04 Deliver & Channel Growth — We export platform-ready masters for web, paid campaigns, Instagram Reels, and LinkedIn, supporting consistent publishing and brand growth.',
    cardTrimMargin: true,
    icon: Share2,
  },
]

const MILESTONE_THRESHOLDS = [0.05, 0.36, 0.68, 0.94] as const

/**
 * ProcessStrip – Vertical scroll-driven milestone timeline with borderless
 * portrait cards on the left and authentic G8G Media team photos on the right.
 */
export function ProcessStrip() {
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const reduced = useReducedMotion()
  const [activeMilestone, setActiveMilestone] = useState<number>(reduced ? 3 : -1)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 68%', 'end 62%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  useEffect(() => {
    if (reduced) {
      setActiveMilestone(3)
      return
    }
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      let next = -1
      for (let i = 0; i < MILESTONE_THRESHOLDS.length; i++) {
        if (latest >= MILESTONE_THRESHOLDS[i]) {
          next = i
        }
      }
      setActiveMilestone((prev) => (prev !== next ? next : prev))
    })
    return () => unsubscribe()
  }, [scrollYProgress, reduced])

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

        {/* Vertical Scroll-Driven Milestone Timeline */}
        <div ref={timelineRef} className="relative mx-auto max-w-5xl">
          {/* Center track + animated orange progress fill (desktop) */}
          <div
            className="hidden md:block absolute left-1/2 top-10 bottom-10 w-[3px] -translate-x-1/2 rounded-full bg-border-warm/80 overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              className="w-full h-full bg-gradient-to-b from-brand-orange via-brand-sunlight to-brand-orange origin-top"
              style={reduced ? { scaleY: 1 } : { scaleY: smoothProgress }}
            />
          </div>

          <div className="flex flex-col gap-10 sm:gap-12 md:gap-14">
            {PROCESS_STEPS.map((item, idx) => {
              const reached = activeMilestone >= idx
              const isCurrent = activeMilestone === idx

              const infoCard = (
                <BlurReveal delay={0.04} y={24} blur={8}>
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={item.cardImage}
                      alt={item.cardImageAlt || item.name}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-auto block ${item.cardTrimMargin ? 'scale-[1.08]' : ''}`}
                    />
                  </div>
                </BlurReveal>
              )

              const imageCard = (
                <MaskReveal delay={0.1}>
                  <div className="group overflow-hidden rounded-2xl aspect-[16/10]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </MaskReveal>
              )

              return (
                <div
                  key={item.step}
                  className="relative grid grid-cols-1 md:grid-cols-[1fr_56px_1fr] items-center gap-5 md:gap-6"
                >
                  {/* Left Slot: Borderless Portrait Card */}
                  <div className="md:order-1">{infoCard}</div>

                  {/* Center Milestone Node */}
                  <div
                    className="hidden md:flex md:order-2 items-center justify-center relative z-10"
                    aria-hidden="true"
                  >
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full font-display text-sm font-bold transition-all duration-300 ${
                        reached
                          ? isCurrent
                            ? 'bg-brand-orange text-white scale-110 ring-4 ring-soft-white shadow-[0_0_0_6px_rgba(241,90,10,0.22)]'
                            : 'bg-brand-orange text-white ring-4 ring-soft-white shadow-sm'
                          : 'bg-cream text-warm-grey border-2 border-border-warm ring-4 ring-soft-white'
                      }`}
                    >
                      {reached && !isCurrent ? (
                        <Check size={15} strokeWidth={2.75} />
                      ) : (
                        item.step
                      )}
                    </span>
                  </div>

                  {/* Right Slot: Borderless Studio/Team Photo */}
                  <div className="md:order-3">{imageCard}</div>
                </div>
              )
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
