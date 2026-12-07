import React from 'react'
import type { Metadata } from 'next'
import { PageContainer } from '@/components/layout/PageContainer'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { WavyDivider } from '@/components/common/WavyDivider'
import { BackgroundLogoWatermark } from '@/components/common/BackgroundLogoWatermark'
import { getOrganizationSchema, getBreadcrumbSchema } from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'
import { ArrowUpRight, Compass, Layers, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'About G8G Media & G8G Agency | Creative Media Studio',
  },
  description:
    'G8G Media is the creative media and video production division of G8G Agency, uniting filmmaking, CGI, AI visuals, and social growth for modern brands.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About G8G Media & G8G Agency | Creative Media Studio',
    description:
      'G8G Media is the creative media and video production division of G8G Agency, uniting filmmaking, CGI, AI visuals, and social growth for modern brands.',
    url: `${SITE_URL}/about`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'G8G Media & G8G Agency — Creative Media Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About G8G Media & G8G Agency | Creative Media Studio',
    description:
      'G8G Media is the creative media and video production division of G8G Agency, uniting filmmaking, CGI, AI visuals, and social growth for modern brands.',
    images: ['/g8g-media-logo.png'],
  },
}

export default function AboutPage() {
  const origin = SITE_URL
  const orgSchema = getOrganizationSchema(origin)
  const breadcrumbs = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
    origin,
  )

  return (
    <main id="main-content" className="pt-20 bg-white">
      {/* JSON-LD Structured Data (SEO + GEO Entity Architecture) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([orgSchema, breadcrumbs]) }}
      />

      {/* Editorial Header */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative">
            <div className="lg:col-span-7 xl:col-span-7 relative z-10">
              <Eyebrow>ABOUT G8G MEDIA</Eyebrow>
              <h1 className="mt-4 font-display text-display-xl md:text-display-2xl font-bold text-text-primary tracking-tight leading-[1.05]">
                Turning Ideas into{' '}
                <span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-8">
                  Brand Momentum.
                </span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-text-muted leading-relaxed max-w-2xl">
                G8G Media is the creative media, video production, and digital brand growth division of G8G Agency. We combine filmmaking, 3D CGI, AI-assisted visual creation, content strategy, and Instagram and LinkedIn management to help brands communicate clearly.
              </p>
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

      {/* Brand Architecture Breakdown */}
      <section className="py-20 md:py-28 relative bg-bg-secondary/30">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div>
                <Eyebrow>Organizational Framework</Eyebrow>
                <SectionHeading level={2} size="lg" className="mt-3">
                  G8G Agency &amp;{' '}
                  <span className="text-accent">G8G Media.</span>
                </SectionHeading>
                <p className="mt-4 text-base text-text-muted leading-relaxed">
                  Our structure connects strategic product thinking with dedicated visual craft and brand growth.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Parent Brand Card */}
              <div className="p-8 rounded-md bg-bg-primary border border-border-subtle">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                    PARENT ENTITY
                  </span>
                  <span className="h-2 w-2 rounded-full bg-border-subtle" />
                </div>
                <h3 className="font-display text-2xl font-bold text-text-primary">
                  G8G Agency
                </h3>
                <p className="mt-3 text-sm text-text-muted leading-relaxed">
                  Focuses on product strategy, digital product building, and growth systems under the guiding principle: &ldquo;Turning Great Ideas into Great Products.&rdquo;
                </p>
              </div>

              {/* Primary Division Card */}
              <div className="p-8 rounded-md bg-bg-primary border border-accent/40 shadow-xl shadow-accent/5">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    CREATIVE MEDIA DIVISION
                  </span>
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                </div>
                <h3 className="font-display text-2xl font-bold text-text-primary">
                  G8G Media
                </h3>
                <p className="mt-3 text-sm text-text-muted leading-relaxed">
                  Dedicated to commercial video production, brand films, CGI and AI-assisted visuals, creative direction, and digital brand growth across Instagram and LinkedIn.
                </p>

                <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                  <span className="text-xs font-mono text-text-muted">
                    VIDEO · CGI &amp; AI · SOCIAL GROWTH
                  </span>
                  <Button
                    as="a"
                    href="/services/video-production"
                    variant="primary"
                    size="sm"
                    className="gap-1.5"
                  >
                    <span>Explore Services</span>
                    <ArrowUpRight size={14} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Organic Wavy Divider */}
      <WavyDivider index={1} />

      {/* Craft Principles */}
      <section className="py-20 md:py-28 relative">
        <PageContainer>
          <div className="max-w-3xl mb-16">
            <Eyebrow>Craft Principles</Eyebrow>
            <SectionHeading level={2} size="lg" className="mt-3">
              How we approach{' '}
              <span className="text-accent">the work.</span>
            </SectionHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-md bg-bg-secondary border border-border-subtle flex flex-col gap-4">
              <span className="p-2.5 rounded bg-bg-primary text-accent border border-border-subtle w-fit">
                <Compass size={20} />
              </span>
              <h3 className="font-display text-lg font-bold text-text-primary">
                Story Before Spectacle
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Visual polish only works when the message is clear. Every project starts with positioning, audience context, and a tight script.
              </p>
            </div>

            <div className="p-8 rounded-md bg-bg-secondary border border-border-subtle flex flex-col gap-4">
              <span className="p-2.5 rounded bg-bg-primary text-accent border border-border-subtle w-fit">
                <Layers size={20} />
              </span>
              <h3 className="font-display text-lg font-bold text-text-primary">
                Built for Modern Feeds &amp; Screens
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                We design creative direction to move cleanly between widescreen web placements and vertical social formats.
              </p>
            </div>

            <div className="p-8 rounded-md bg-bg-secondary border border-border-subtle flex flex-col gap-4">
              <span className="p-2.5 rounded bg-bg-primary text-accent border border-border-subtle w-fit">
                <ShieldCheck size={20} />
              </span>
              <h3 className="font-display text-lg font-bold text-text-primary">
                Structured Collaboration
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Clear checkpoints from brief and script to rough cut and final master keep expectations aligned without guesswork.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Organic Wavy Divider */}
      <WavyDivider index={2} />

      {/* CTA */}
      <ClosingCTA
        headline="Have an ambitious idea in development?"
        supportingCopy="Let's discuss how G8G Media can help translate it into compelling video and creative content."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Explore Selected Work"
        secondaryHref="/work"
      />
    </main>
  )
}
