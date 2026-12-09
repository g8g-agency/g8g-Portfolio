'use client'

import React from 'react'
import Link from 'next/link'
import { Camera, Box, Clapperboard, Layers, Diamond, ArrowRight } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'

const services = [
  {
    title: 'Video Production & Filmmaking',
    description: 'Brand films, commercials, product videos, explainers, and short-form reels directed from concept to master.',
    icon: Camera,
    href: '/services/video-production#production',
  },
  {
    title: 'CGI, Animation & AI Visuals',
    description: '3D CGI visualization, motion graphics, hybrid VFX, and client-facing AI video creation.',
    icon: Box,
    href: '/services/video-production#cgi-ai',
  },
  {
    title: 'Creative Direction & Scripting',
    description: 'Concepts, treatments, scripts, and storyboards that align every visual frame with your message.',
    icon: Clapperboard,
    href: '/services/video-production#creative-direction',
  },
  {
    title: 'Content Strategy',
    description: 'Campaign architecture and multi-format content planning built for digital brand growth.',
    icon: Layers,
    href: '/services/video-production#strategy-social',
  },
  {
    title: 'Instagram & LinkedIn Management',
    description: 'Ongoing content calendars, publishing, and visual channel growth tailored for Instagram and LinkedIn.',
    icon: Diamond,
    href: '/services/video-production#social-management',
  },
]

export function OurServicesStrip() {
  return (
    <section
      id="services"
      className="py-12 sm:py-16 md:py-[72px] bg-white border-y border-border-subtle/70"
      aria-label="Our Creative and Growth Capabilities"
    >
      <PageContainer>
        {/* Eyebrow & Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E79]" />
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF2E79]">
                CAPABILITIES
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-text-primary tracking-tight leading-[1.1]">
              Connected Creative &amp; Growth Capabilities.
            </h2>
          </div>

          <Link
            href="/services/video-production"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-semibold text-[#111111] hover:text-[#FF2E79] transition-colors group self-start sm:self-auto cursor-pointer"
          >
            <span>Explore All Services</span>
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 5-Column Capability Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-7 lg:gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <Link
                key={service.title}
                href={service.href}
                className="flex flex-col items-start p-5 sm:p-6 rounded-2xl bg-bg-subtle hover:bg-white border border-border-subtle hover:border-accent/40 shadow-sm hover:shadow-card transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-10 h-10 rounded-xl bg-white group-hover:bg-accent text-text-primary group-hover:text-white flex items-center justify-center mb-4 transition-colors shadow-sm">
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                <span className="font-body text-[11px] text-accent font-semibold mb-1">
                  0{idx + 1}
                </span>

                <h3 className="font-display text-base font-bold text-text-primary group-hover:text-accent transition-colors mb-2 leading-snug">
                  {service.title}
                </h3>

                <p className="font-body text-[14px] leading-relaxed text-text-muted font-normal">
                  {service.description}
                </p>
              </Link>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}
