import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { WavyDivider } from '@/components/common/WavyDivider'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { StickyMobileCTA } from '@/components/common/StickyMobileCTA'
import { SERVICE_HUB_CARDS } from '@/data/servicePages'

export function ServicesHubView() {
  return (
    <main id="main-content" className="min-h-screen bg-white text-[#111111] pb-24 sm:pb-0">
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16">
        <PageContainer>
          <div className="max-w-3xl">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF2E79]">
              OUR SERVICES
            </p>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-[#111111]">
              Creative Production &amp;{' '}
              <span className="text-[#FF2E79]">Social Media Growth</span> Under One Roof.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#62616A] leading-relaxed">
              G8G Media partners with businesses in India and internationally to produce commercial
              videos, 3D Animation, AI-assisted films, and ongoing Instagram &amp; LinkedIn content.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#FF2E79] text-white px-6 py-3 text-sm font-semibold transition-colors"
              >
                <span>Request a Project</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] hover:border-[#111111] bg-white text-[#111111] px-6 py-3 text-sm font-semibold transition-colors"
              >
                <span>View Portfolio</span>
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>

      <WavyDivider />

      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="max-w-2xl mb-10">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF2E79]">
              SERVICE CAPABILITIES
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]">
              Choose the Service Built for Your Goal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_HUB_CARDS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-2xl border border-[#E9E6EB] bg-white hover:border-[#FF2E79]/45 p-6 sm:p-7 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#FDF2FA] px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF2E79]">
                    {card.track}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#111111] group-hover:text-[#FF2E79] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#62616A] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111]">
                  <span>{card.ctaLabel}</span>
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </section>

      <ClosingCTA
        headline="Not Sure Which Scope Fits Best?"
        supportingCopy="Tell us what you're launching or growing—whether it's a single product film or monthly Instagram & LinkedIn management."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
      />
      <StickyMobileCTA />
    </main>
  )
}
