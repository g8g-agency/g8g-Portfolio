'use client'

import React from 'react'
import Link from 'next/link'
import { PageContainer } from '@/components/layout/PageContainer'
import {
  ArrowRight,
  Box,
  Layers,
  Megaphone,
  Sparkles,
  TrendingUp,
  Video,
} from 'lucide-react'

const SOLUTIONS = [
  {
    icon: Layers,
    title: 'Social Media Management',
    description:
      'End-to-end management of your Instagram and LinkedIn channels — content, posting, consistency, and growth.',
  },
  {
    icon: Video,
    title: 'Content Production',
    description:
      'High-craft commercials, brand films, product videos, reels, and short-form content built for attention.',
  },
  {
    icon: Box,
    title: '3D animation & 3D Content',
    description:
      'Photorealistic 3D product visualization, 3D animation commercials, and AI-assisted visuals that make brands stand out.',
  },
  {
    icon: Megaphone,
    title: 'Brand Strategy & Positioning',
    description:
      'A clear, compelling digital identity and content strategy to position your brand with authority online.',
  },
  {
    icon: TrendingUp,
    title: 'Growth & Performance',
    description:
      'Platform-native creative and editorial systems structured to deepen audience engagement and retention.',
  },
  {
    icon: Sparkles,
    title: 'Creative Campaigns',
    description:
      'Integrated visual campaigns uniting film, 3D animation, and social storytelling for launches and long-term brand value.',
  },
]

const APPROACH_PILLARS = [
  {
    step: '01',
    title: 'Brand Strategy & Positioning',
    description: 'Clarifying your message, audience, and content direction before creating assets.',
  },
  {
    step: '02',
    title: 'Creative Direction & Content',
    description: 'Scripting, filming, 3D Animation, and AI-assisted visual storytelling built for attention.',
  },
  {
    step: '03',
    title: 'Social Media Management',
    description: 'Consistent publishing, reels, and channel management across Instagram and LinkedIn.',
  },
  {
    step: '04',
    title: 'Integrated Brand Growth',
    description: 'Connecting campaigns, editorial content, and creative production into one system.',
  },
]

export function AboutLandingView() {

  return (
    <div className="bg-white pb-8">
      {/* 1. HERO CARD */}
      <section className="pt-6 pb-10 sm:pt-8 sm:pb-14">
        <PageContainer>
          <div
            className="rounded-3xl border border-[#EE82FB]/25 px-6 sm:px-12 py-12 sm:py-16 text-center shadow-[0_10px_36px_rgba(238,130,251,0.12)]"
            style={{
              background:
                'linear-gradient(135deg, #FDF2FA 0%, #FCE6F6 45%, #F5DDFB 100%)',
            }}
          >
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111111] leading-[1.08] max-w-2xl mx-auto">
              A Creative &amp; Social Media Partner for Modern Brands.
            </h1>
            <p className="mt-4 text-xs sm:text-sm text-[#4A4954] max-w-xl mx-auto leading-relaxed">
              We help brands build a strong online presence through creative content, strategic social media management, and digital storytelling.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* 2. ABOUT SPLIT */}
      <section className="py-10 sm:py-14">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#E9E6EB] bg-[#F7F7F8] shadow-sm">
              <img
                src="/images/showcase/studio-team-full.png"
                alt="G8G Media creative production and digital strategy workspace"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <span className="inline-block rounded-full bg-[#FCE7F6] border border-[#EE82FB]/30 px-3.5 py-1 text-[11px] font-semibold text-[#111111] mb-4">
                About G8G Media
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111] leading-[1.15]">
                More Than a Production Company &mdash; We Build Brands Online.
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-[#62616A] leading-relaxed">
                G8G Media is the creative media, video production, and digital brand growth division of G8G Agency. We unite filmmaking, 3D Animation, AI-assisted visual creation, content strategy, and Instagram &amp; LinkedIn management so brands stand out everywhere audiences look.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 3. WHAT WE DO (3x2 SOLUTIONS GRID) */}
      <section className="py-12 sm:py-16" aria-labelledby="about-solutions-heading">
        <PageContainer>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <span className="inline-block rounded-full bg-[#FCE7F6] border border-[#EE82FB]/30 px-3.5 py-1 text-[11px] font-semibold text-[#111111] mb-3">
                What We Do
              </span>
              <h2
                id="about-solutions-heading"
                className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#111111]"
              >
                End-to-End{' '}
                <span className="gradient-text-pink-purple-cyan">
                  Brand Growth Solutions
                </span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#62616A] max-w-lg mx-auto">
                A complete creative and digital setup to build, manage, and grow your brand across platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SOLUTIONS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#EE82FB]/25 bg-[#FDF2FA]/75 hover:bg-[#FDF2FA] p-6 transition-colors"
                  >
                    <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-[#EE82FB]/30 text-[#FF2E79] mb-4">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#62616A] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 4. HOW WE WORK — Company-Led Presentation */}
      <section className="py-10 sm:py-14" aria-labelledby="about-approach-heading">
        <PageContainer>
          <div
            className="max-w-5xl mx-auto rounded-3xl border border-lavender/25 px-6 sm:px-10 py-12 text-center"
            style={{
              background:
                'linear-gradient(135deg, #FDF2FA 0%, #FCE6F6 50%, #F5DDFB 100%)',
            }}
          >
            <span className="inline-block rounded-full bg-white/80 border border-lavender/30 px-3.5 py-1 text-[11px] font-semibold text-text-primary mb-3">
              How We Work
            </span>
            <h2
              id="about-approach-heading"
              className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-text-primary"
            >
              Built as One{' '}
              <span className="gradient-text-brand">Creative &amp; Growth</span> System
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-text-muted max-w-lg mx-auto">
              Every project connects brand strategy, visual production, and ongoing channel execution so your online presence stays consistent.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              {APPROACH_PILLARS.map((pillar) => (
                <div
                  key={pillar.step}
                  className="rounded-2xl bg-white/85 border border-white p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block font-body text-[11px] font-bold text-accent mb-2">
                      {pillar.step}
                    </span>
                    <h3 className="font-display text-sm font-bold text-text-primary mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 5. BOTTOM CTA BAR */}
      <section className="pt-4 pb-6">
        <PageContainer>
          <div
            className="max-w-5xl mx-auto rounded-3xl border border-[#EE82FB]/30 px-6 sm:px-10 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            style={{
              background:
                'linear-gradient(135deg, #FCE7F6 0%, #F7D4FB 55%, #EE82FB 100%)',
            }}
          >
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                Let&apos;s Build Your Brand Together.
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#3C3B44]">
                From content to community, we&apos;ll help you grow online.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] hover:bg-[#262626] text-white text-xs font-semibold px-6 py-3 shrink-0 transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </PageContainer>
      </section>
    </div>
  )
}
