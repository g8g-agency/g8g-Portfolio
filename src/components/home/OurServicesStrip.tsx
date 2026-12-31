'use client'

import React from 'react'
import Link from 'next/link'
import { PageContainer } from '../layout/PageContainer'
import { BlurReveal } from '../motion/BlurReveal'
import { TextReveal } from '../motion/TextReveal'
import { MaskReveal } from '../motion/MaskReveal'
import { StaggerContainer, StaggerItem } from '../motion/StaggerContainer'

interface ServiceCard {
  title: string
  description: string
  href: string
  image: string
  imageAlt: string
  badge: string
  tags: string[]
  surfaceClass: string
  tiltClass?: string
}

const SERVICE_CARDS: ServiceCard[] = [
  {
    title: 'Social Strategy & Management',
    description:
      'Content calendars, channel positioning, and consistent publishing tailored for your audience.',
    href: '/services/social-media-management',
    image: '/images/showcase/studio-team-full.png',
    imageAlt: 'G8G Media team planning social media strategy and content calendars',
    badge: 'Content Plan · M T W T F',
    tags: ['Strategy', 'Calendars', 'Audits'],
    surfaceClass: 'bg-cream',
  },
  {
    title: 'Video Production & Reels',
    description:
      'Brand films, product commercials, and short-form social reels directed from concept to master.',
    href: '/services/video-production',
    image: '/images/showcase/services-hero-camera.png',
    imageAlt: 'Cinema camera rig prepared for G8G Media video production',
    badge: '4K Commercial & Reels',
    tags: ['Brand Films', 'Reels', 'Explainers'],
    surfaceClass: 'bg-soft-white',
    tiltClass: 'lg:-rotate-[1.5deg] lg:hover:rotate-0',
  },
  {
    title: '3D Animation & AI Video',
    description:
      'Photorealistic 3D product animation, motion graphics, and AI-assisted hybrid commercials.',
    href: '/services/ai-video-production',
    image: '/images/showcase/nexa-media.png',
    imageAlt: '3D animation and architectural visual production by G8G Media',
    badge: '3D Animation · Hybrid AI Visuals',
    tags: ['3D Animation', 'AI Video', 'Motion'],
    surfaceClass: 'bg-[#FCE3CF]',
  },
  {
    title: 'Instagram & LinkedIn Growth',
    description:
      'Dedicated visual storytelling, executive LinkedIn content, and Reels built for organic reach.',
    href: '/services/instagram-management',
    image: '/images/showcase/hero-studio-orange.jpg',
    imageAlt: 'G8G Media orange-lit studio for podcast and social video production',
    badge: 'Instagram & LinkedIn',
    tags: ['Instagram', 'LinkedIn', 'Carousels'],
    surfaceClass: 'bg-cream',
  },
]

/**
 * OurServicesStrip – 4-card image-led service showcase in the G8G Media
 * warm cream, soft white, ink, and brand-orange design system.
 */
export function OurServicesStrip() {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-white border-t border-border-warm/60 overflow-hidden scroll-mt-24"
      aria-labelledby="services-heading"
    >
      <PageContainer>
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12 flex flex-col items-center">
          <BlurReveal y={14} blur={6}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-soft-white px-3.5 py-1 font-body text-label font-bold uppercase tracking-[0.16em] text-ink shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              Services
            </span>
          </BlurReveal>

          <TextReveal
            id="services-heading"
            as="h2"
            segments={[
              { text: 'Your' },
              { text: 'Brand Studio', className: 'text-brand-orange' },
            ]}
            className="mt-4 font-display text-display-xl font-bold text-ink tracking-[-0.02em] leading-[0.96]"
          />

          <BlurReveal delay={0.12} y={16} blur={6}>
            <p className="mt-3.5 font-body text-sm sm:text-base text-warm-grey leading-relaxed max-w-xl">
              Pick one deliverable or let us run your full social and visual growth.
            </p>
          </BlurReveal>

          <BlurReveal delay={0.2} y={14} blur={6}>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded-full border border-ink/25 bg-soft-white hover:border-ink hover:bg-cream px-6 py-2.5 font-body text-sm font-semibold text-ink transition-colors duration-200 whitespace-nowrap"
            >
              Start a Project
            </Link>
          </BlurReveal>
        </div>

        {/* 4-Column Service Cards */}
        <StaggerContainer
          staggerSec={0.085}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {SERVICE_CARDS.map((card) => (
            <StaggerItem key={card.title} y={26} blur={8} className="flex">
              <Link
                href={card.href}
                className={`group w-full rounded-[24px] border border-border-warm p-3.5 sm:p-4 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-all duration-300 ease-out hover:-translate-y-1.5 ${card.surfaceClass} ${card.tiltClass ?? ''}`}
              >
                <div>
                  {/* Top Visual Frame + Floating Glassmorphic Badge */}
                  <MaskReveal className="relative overflow-hidden rounded-[18px] bg-ink aspect-[4/3.6]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />

                    <div className="absolute top-3 left-3 right-3 flex justify-start">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/85 backdrop-blur-md border border-white/70 px-3 py-1.5 font-body text-[11px] font-bold text-ink shadow-sm">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-brand-orange shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{card.badge}</span>
                      </span>
                    </div>
                  </MaskReveal>

                  {/* Title & Concise Copy */}
                  <div className="px-1 pt-4">
                    <h3 className="font-display text-2xl sm:text-[26px] font-bold text-ink group-hover:text-brand-orange transition-colors leading-[1.02] tracking-[-0.015em]">
                      {card.title}
                    </h3>

                    <p className="mt-2 font-body text-xs sm:text-[13px] text-warm-grey leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Pill Tags */}
                <div className="mt-5 px-1 pb-1 flex flex-wrap gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-white/90 border border-border-warm px-3 py-1 font-body text-[11px] font-semibold text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </PageContainer>
    </section>
  )
}
