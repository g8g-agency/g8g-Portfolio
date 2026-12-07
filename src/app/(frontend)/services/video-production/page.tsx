import React from 'react'
import type { Metadata } from 'next'
import { PageContainer } from '@/components/layout/PageContainer'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { ServiceFAQ } from '@/components/services/ServiceFAQ'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { WavyDivider } from '@/components/common/WavyDivider'
import { BackgroundLogoWatermark } from '@/components/common/BackgroundLogoWatermark'
import { mediaServices, processSteps, serviceFAQs } from '@/data/mediaServices'
import {
  getVideoProductionServiceSchema,
  getBreadcrumbSchema,
  getFaqSchema,
  getProductionProcessSchema,
} from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'
import {
  ArrowUpRight,
  Film,
  CheckCircle,
  Play,
  Layers,
  Sparkles,
  Clapperboard,
  Tv,
  Smartphone,
  Cpu,
  ShieldCheck,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Video Production, CGI, AI Video & Brand Growth',
  description:
    "Explore G8G Media's services: commercial video production, brand films, 3D CGI, AI video creation, content strategy, and Instagram & LinkedIn management.",
  alternates: {
    canonical: `${SITE_URL}/services/video-production`,
  },
  openGraph: {
    title: 'Video Production, CGI, AI Video & Brand Growth | G8G Media',
    description:
      "Explore G8G Media's services: commercial video production, brand films, 3D CGI, AI video creation, content strategy, and Instagram & LinkedIn management.",
    url: `${SITE_URL}/services/video-production`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'G8G Media — Video Production, CGI, AI Video & Brand Growth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Production, CGI, AI Video & Brand Growth | G8G Media',
    description:
      "Explore G8G Media's services: commercial video production, brand films, 3D CGI, AI video creation, content strategy, and Instagram & LinkedIn management.",
    images: ['/g8g-media-logo.png'],
  },
}

export default function VideoProductionPage() {
  const origin = SITE_URL
  const serviceSchema = getVideoProductionServiceSchema(origin)
  const faqSchema = getFaqSchema(serviceFAQs, origin)
  const processSchema = getProductionProcessSchema(origin)
  const breadcrumbSchema = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Video Production & Brand Growth', path: '/services/video-production' },
    ],
    origin,
  )

  return (
    <main id="main-content" className="pt-20 bg-white">
      {/* JSON-LD Structured Data (SEO + AEO + GEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceSchema, faqSchema, processSchema, breadcrumbSchema]),
        }}
      />

      {/* ── A. SERVICE HERO ─────────────────────────────────── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        aria-labelledby="service-hero-heading"
      >
        {/* Ambient lighting */}
        <div
          className="pointer-events-none absolute -top-32 right-1/4 w-[600px] h-[600px] rounded-full opacity-[0.05]"
          style={{
            background: 'radial-gradient(circle, #C5FF62 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative">
            <div className="lg:col-span-7 xl:col-span-7 relative z-10">
              <Eyebrow>G8G MEDIA · SERVICES</Eyebrow>
              <h1
                id="service-hero-heading"
                className="mt-4 font-display text-display-xl md:text-display-2xl font-bold text-text-primary tracking-tight leading-[1.05]"
              >
                Video Production, Visual Craft &amp;{' '}
                <span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-8">
                  Brand Growth.
                </span>
              </h1>

              <p className="mt-6 text-lg md:text-xl text-text-muted leading-relaxed max-w-2xl">
                We partner with modern brands across three connected pillars: creative video production, CGI and AI-assisted visual creation, and ongoing content strategy with Instagram and LinkedIn management.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button as="a" href="/contact?service=video-production" variant="primary" size="lg" className="gap-2">
                  <span>Request a Brief</span>
                  <ArrowUpRight size={17} />
                </Button>
                <Button as="a" href="/work" variant="secondary" size="lg">
                  View Selected Work
                </Button>
              </div>
            </div>

            {/* Right Column: Hero Background Logo Watermark */}
            <div className="hidden lg:flex lg:col-span-5 xl:col-span-5 items-center justify-end relative z-0 pointer-events-none select-none">
              <BackgroundLogoWatermark
                size="hero"
                opacity="opacity-65"
                className="w-full translate-y-2 lg:translate-y-6"
              />
            </div>

            {/* Mobile / Tablet subtle background watermark */}
            <div className="lg:hidden absolute -right-10 -bottom-6 pointer-events-none select-none z-0 opacity-25">
              <BackgroundLogoWatermark size="sm" opacity="opacity-100" />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Organic Wavy Divider */}
      <WavyDivider index={0} />

      {/* ── B. TRACK 01: PRODUCTION DELIVERABLES ────────────── */}
      <section className="py-20 md:py-28 relative" aria-labelledby="capabilities-heading">
        <PageContainer>
          <div className="max-w-3xl mb-16">
            <Eyebrow>Track 01 · Scoped Visual Assets</Eyebrow>
            <SectionHeading level={2} size="lg" id="capabilities-heading" className="mt-3">
              Production{' '}
              <span className="text-accent">Deliverables.</span>
            </SectionHeading>
            <p className="mt-4 text-base text-text-muted leading-relaxed">
              Project-scoped films, commercials, 3D CGI, AI-assisted visuals, and short-form reels tailored to your brief and launch channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mediaServices
              .filter((s) => s.track === 'production')
              .map((service) => (
                <div
                  key={service.id}
                  id={service.anchorId}
                  className="p-8 rounded-md bg-bg-secondary border border-border-subtle hover:border-accent/50 transition-colors duration-300 flex flex-col justify-between gap-6 scroll-mt-24"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-accent bg-accent/10 px-2.5 py-1 rounded border border-accent/20">
                        DELIVERABLE {service.number}
                      </span>
                      <span className="text-xs font-mono text-text-muted uppercase">
                        SCOPED PER BRIEF
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-text-primary">
                      {service.title}
                    </h3>

                    <p className="text-xs text-text-muted/80 italic mt-1">
                      {service.headline}
                    </p>

                    <p className="text-sm text-text-muted leading-relaxed mt-4">
                      {service.shortDesc}
                    </p>

                    <div className="mt-6 pt-4 border-t border-border-subtle">
                      <span className="text-xs font-display uppercase tracking-widest text-text-primary font-semibold block mb-2">
                        Scope &amp; Outputs:
                      </span>
                      <ul className="space-y-1.5 text-xs text-text-muted">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <CheckCircle size={13} className="text-accent flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
                    <Button
                      as="a"
                      href={`/contact?service=${service.slug}`}
                      variant="text"
                      size="sm"
                      className="text-accent hover:underline flex items-center gap-1 p-0"
                    >
                      <span>Discuss this scope &rarr;</span>
                    </Button>
                  </div>
                </div>
              ))}
          </div>

          {/* ── TRACK 02: ONGOING STRATEGY & SOCIAL MANAGEMENT ── */}
          <div className="mt-24 pt-16 border-t border-border-subtle">
            <div className="max-w-3xl mb-12">
              <Eyebrow>Track 02 · Brand Growth &amp; Channels</Eyebrow>
              <SectionHeading level={2} size="lg" className="mt-3">
                Ongoing Strategy &amp;{' '}
                <span className="text-accent">Social Management.</span>
              </SectionHeading>
              <p className="mt-4 text-base text-text-muted leading-relaxed">
                Creative direction, content strategy, and ongoing Instagram and LinkedIn management structured separately from one-off production deliverables.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {mediaServices
                .filter((s) => s.track === 'strategy')
                .map((service) => (
                  <div
                    key={service.id}
                    id={service.anchorId}
                    className="p-8 rounded-md bg-bg-primary border border-border-subtle hover:border-accent/50 transition-colors duration-300 flex flex-col justify-between gap-6 scroll-mt-24"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xs text-accent bg-accent/10 px-2.5 py-1 rounded border border-accent/20">
                          GROWTH {service.number}
                        </span>
                        <span className="text-xs font-mono text-text-muted uppercase">
                          ONGOING / RETAINER
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-text-primary">
                        {service.title}
                      </h3>

                      <p className="text-xs text-text-muted/80 italic mt-1">
                        {service.headline}
                      </p>

                      <p className="text-sm text-text-muted leading-relaxed mt-4">
                        {service.shortDesc}
                      </p>

                      <div className="mt-6 pt-4 border-t border-border-subtle">
                        <span className="text-xs font-display uppercase tracking-widest text-text-primary font-semibold block mb-2">
                          Engagement Focus:
                        </span>
                        <ul className="space-y-1.5 text-xs text-text-muted">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                              <CheckCircle size={13} className="text-accent flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
                      <Button
                        as="a"
                        href="/contact?service=social-management"
                        variant="text"
                        size="sm"
                        className="text-accent hover:underline flex items-center gap-1 p-0"
                      >
                        <span>Discuss growth support &rarr;</span>
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Organic Wavy Divider */}
      <WavyDivider index={1} />

      {/* ── C. INDUSTRIES & FOUR-STAGE WORKFLOW ─────────────── */}
      <section className="py-20 md:py-28 relative bg-bg-secondary/30">
        <PageContainer>
          <div className="max-w-3xl mb-12">
            <Eyebrow>Sector Context</Eyebrow>
            <SectionHeading level={2} size="lg" className="mt-3">
              Industries We{' '}
              <span className="text-accent">Create For.</span>
            </SectionHeading>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              {
                name: 'Hospitality & Hotels',
                desc: 'Destination-led property films, guestroom and dining showcases, and event-space storytelling.',
              },
              {
                name: 'Real Estate & Architecture',
                desc: 'Architectural CGI, FPV-style spatial walkthroughs, and luxury residence films.',
              },
              {
                name: 'Food & Beverage',
                desc: 'Storefront features, presenter-led stories, and social-first culinary content.',
              },
              {
                name: 'Travel & Tourism',
                desc: 'High-contrast destination narratives and campaign commercials.',
              },
              {
                name: 'Luxury Retail & Lifestyle',
                desc: 'Macro product films and refined visual identity pieces.',
              },
              {
                name: 'Technology, SaaS & Startups',
                desc: 'Product launch films, UI-driven explainers, and founder storytelling.',
              },
            ].map((ind) => (
              <div
                key={ind.name}
                className="p-6 rounded-md bg-bg-primary border border-border-subtle"
              >
                <h3 className="font-display text-base font-bold text-text-primary mb-2">
                  {ind.name}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-16 border-t border-border-subtle">
            <div className="max-w-3xl mb-12">
              <Eyebrow>Collaborative Process</Eyebrow>
              <SectionHeading level={2} size="lg" className="mt-3">
                A Four-Stage{' '}
                <span className="text-accent">Production Workflow.</span>
              </SectionHeading>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="p-6 rounded-md bg-bg-primary border border-border-subtle flex flex-col gap-3"
                >
                  <span className="font-mono text-xs text-accent font-semibold">
                    STAGE {step.number}
                  </span>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="text-xs font-mono text-text-muted uppercase">
                    {step.subtitle}
                  </p>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Organic Wavy Divider */}
      <WavyDivider index={2} />

      {/* ── D. PRODUCTION FAQ ACCORDION ─────────────────────── */}
      <ServiceFAQ />

      {/* Organic Wavy Divider */}
      <WavyDivider index={3} />

      {/* ── E. CLOSING CTA ──────────────────────────────────── */}
      <ClosingCTA
        headline="Ready to plan your next project?"
        supportingCopy="Share what you're building or launching. We'll help shape the right approach across video production, CGI and AI visuals, or Instagram and LinkedIn growth."
        primaryLabel="Start Your Project"
        primaryHref="/contact?service=video-production"
        secondaryLabel="Explore Selected Work"
        secondaryHref="/work"
      />
    </main>
  )
}
