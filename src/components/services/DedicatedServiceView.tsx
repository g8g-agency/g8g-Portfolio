import React from 'react'
import Link from 'next/link'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { WavyDivider } from '@/components/common/WavyDivider'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { StickyMobileCTA } from '@/components/common/StickyMobileCTA'
import type { DedicatedServicePageData } from '@/data/servicePages'

interface DedicatedServiceViewProps {
  service: DedicatedServicePageData
}

export function DedicatedServiceView({ service }: DedicatedServiceViewProps) {
  return (
    <main id="main-content" className="min-h-screen bg-white text-[#111111] pb-24 sm:pb-0">
      {/* 1. Editorial Split Hero */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16">
        <PageContainer>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#62616A]">
              <li>
                <Link href="/" className="hover:text-[#FF2E79] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-[#FF2E79] transition-colors">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-[#111111]" aria-current="page">
                {service.breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF2E79]">
                {service.eyebrow}
              </p>
              <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] leading-[1.08] text-[#111111]">
                {service.h1Prefix}
                <span className="text-[#FF2E79]">{service.h1Accent}</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#62616A] leading-relaxed max-w-xl">
                {service.heroLead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/contact?service=${service.enquiryQuery}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#FF2E79] text-white px-6 py-3 text-sm font-semibold transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] hover:border-[#111111] bg-white text-[#111111] px-6 py-3 text-sm font-semibold transition-colors"
                >
                  <span>See Our Work</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-[#E9E6EB] bg-[#FAFAFA] aspect-[16/10]">
                <img
                  src={service.heroImage.src}
                  alt={service.heroImage.alt}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <WavyDivider />

      {/* 2. Capabilities & Deliverables */}
      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]">
              {service.overviewTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#62616A] leading-relaxed">
              {service.overviewBody}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-[#E9E6EB] bg-[#FAFAFA]/60 p-6"
              >
                <h3 className="font-display text-lg font-bold text-[#111111]">{cap.title}</h3>
                <p className="mt-2 text-sm text-[#62616A] leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#EE82FB]/35 bg-[#FDF2FA]/60 p-6 sm:p-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#111111]">
              {service.deliverablesTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#111111]">
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0 text-[#FF2E79]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </PageContainer>
      </section>

      <WavyDivider />

      {/* 3. Verified G8G Portfolio Proof */}
      {service.portfolioProof.length > 0 && (
        <>
          <section className="py-12 sm:py-16">
            <PageContainer>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF2E79]">
                    SELECTED WORK
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]">
                    Relevant G8G Media Case Studies
                  </h2>
                </div>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#FF2E79] transition-colors"
                >
                  <span>View full portfolio</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {service.portfolioProof.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/work/${item.slug}`}
                    className="group rounded-2xl border border-[#E9E6EB] bg-white overflow-hidden hover:border-[#FF2E79]/40 transition-colors flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-[#111111] overflow-hidden">
                      <img
                        src={item.thumbnail}
                        alt={`${item.title} — ${item.category} by G8G Media`}
                        className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF2E79]">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#111111] group-hover:text-[#FF2E79] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#62616A] leading-relaxed flex-1">
                        {item.summary}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111]">
                        <span>View Case Study</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </PageContainer>
          </section>

          <WavyDivider />
        </>
      )}

      {/* 4. Transparent 4-Step Process */}
      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="max-w-2xl">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF2E79]">
              HOW WE WORK
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]">
              A Clear, Predictable Delivery Workflow
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E9E6EB] bg-white p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FDF2FA] text-xs font-bold text-[#FF2E79]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#62616A] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      <WavyDivider />

      {/* 5. Buying Questions (FAQs) */}
      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="max-w-3xl mx-auto">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF2E79] text-center">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111] text-center">
              Common Questions Before Starting
            </h2>

            <div className="mt-8 divide-y divide-[#E9E6EB] border-y border-[#E9E6EB]">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-[#111111]">
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-[#62616A] transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm text-[#62616A] leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <WavyDivider />

      {/* 6. Related Services Internal Linking */}
      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF2E79]">
                EXPLORE RELATED CAPABILITIES
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#111111]">
                Other Services at G8G Media
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#FF2E79] transition-colors"
            >
              <span>All Services</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {service.relatedServices.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="group rounded-2xl border border-[#E9E6EB] bg-[#FAFAFA]/60 hover:border-[#FF2E79]/40 p-6 transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#111111] group-hover:text-[#FF2E79] transition-colors">
                    {rel.label}
                  </h3>
                  <p className="mt-2 text-sm text-[#62616A] leading-relaxed">
                    {rel.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111]">
                  <span>Explore Service</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </section>

      <ClosingCTA
        headline="Ready to Discuss Your Project?"
        supportingCopy="Share your brand goals, target channels, and timeline. We'll recommend the right production or social growth scope."
        primaryLabel="Start Your Project"
        primaryHref={`/contact?service=${service.enquiryQuery}`}
      />
      <StickyMobileCTA />
    </main>
  )
}
