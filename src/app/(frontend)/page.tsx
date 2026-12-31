import React from 'react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { ShowcaseHero } from '@/components/home/ShowcaseHero'
import { PortfolioVideoDeck } from '@/components/portfolio/PortfolioVideoDeck'
import { BrandCredibilitySection } from '@/components/home/BrandCredibilitySection'
import { OurServicesStrip } from '@/components/home/OurServicesStrip'
import { ProcessStrip } from '@/components/home/ProcessStrip'
import { BrandsBar } from '@/components/home/BrandsBar'
import { FaqSection } from '@/components/home/FaqSection'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { StickyMobileCTA } from '@/components/common/StickyMobileCTA'
import {
  getOrganizationSchema,
  getWebsiteSchema,
  getFaqSchema,
  getProductionProcessSchema,
} from '@/lib/structuredData'
import { HOMEPAGE_FAQS } from '@/data/homepageFaqs'
import { getProjectsForView } from '@/lib/cms/projects'
import { SITE_URL } from '@/lib/siteConfig'

export const revalidate = 60

export const metadata: Metadata = {
  title: {
    absolute: 'G8G Media | Creative Media & Digital Brand Growth',
  },
  description:
    'G8G Media is a creative media and digital brand growth company helping brands build, manage, and grow their online presence through social media management, content creation, video production, 3D animation, and brand strategy.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'G8G Media | Creative Media & Digital Brand Growth',
    description:
      'G8G Media is a creative media and digital brand growth company helping brands build, manage, and grow their online presence through social media management, content creation, video production, 3D animation, and brand strategy.',
    url: `${SITE_URL}/`,
    images: ['/g8g-media-logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'G8G Media | Creative Media & Digital Brand Growth',
    description:
      'G8G Media is a creative media and digital brand growth company helping brands build, manage, and grow their online presence through social media management, content creation, video production, 3D animation, and brand strategy.',
    images: ['/g8g-media-logo.png'],
  },
}

export default async function HomePage() {
  const origin = SITE_URL
  const { isEnabled: isDraftPreview } = await draftMode()
  const projects = await getProjectsForView({ includeDrafts: isDraftPreview })

  const orgSchema = getOrganizationSchema(origin)
  const webSchema = getWebsiteSchema(origin)
  const faqSchema = getFaqSchema(HOMEPAGE_FAQS, origin)
  const processSchema = getProductionProcessSchema(origin)

  return (
    <main id="main-content" className="bg-soft-white min-h-screen">
      {/* JSON-LD Structured Data (SEO + AEO + GEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([orgSchema, webSchema, faqSchema, processSchema]),
        }}
      />

      {/* 1. HERO */}
      <ShowcaseHero />

      {/* 2. PORTFOLIO VIDEO DECK */}
      <PortfolioVideoDeck projects={projects} />

      {/* 3. CREDIBILITY METRICS & CAPABILITY TICKER */}
      <BrandCredibilitySection />

      {/* 4. OUR PROCESS — 4-Step Workflow */}
      <ProcessStrip />

      {/* 5. OUR SERVICES — Capability Strip */}
      <OurServicesStrip />

      {/* 6. TRUSTED BY MODERN BRANDS */}
      <BrandsBar />

      {/* 8. FAQ ACCORDION */}
      <FaqSection />

      {/* 9. FINAL CTA BANNER */}
      <ClosingCTA
        headline="Build Your Brand"
        supportingCopy="Share what you're building or growing. We'll help you shape the right plan across social media management, creative content, video and 3D animation, or brand strategy."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
      />

      {/* 12. STICKY MOBILE CTA — Appears on scroll past hero on mobile devices */}
      <StickyMobileCTA />
    </main>
  )
}
