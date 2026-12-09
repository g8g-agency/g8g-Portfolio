import React from 'react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { ShowcaseHero } from '@/components/home/ShowcaseHero'
import { TypeOfWorkBanner } from '@/components/home/TypeOfWorkBanner'
import { ShowcaseProjectList } from '@/components/portfolio/ShowcaseProjectList'
import { OurTeamPartnersSection } from '@/components/home/OurTeamPartnersSection'
import { OurServicesStrip } from '@/components/home/OurServicesStrip'
import { ProcessStrip } from '@/components/home/ProcessStrip'
import { OurStudioSection } from '@/components/home/OurStudioSection'
import { BrandsBar } from '@/components/home/BrandsBar'
import { FaqSection } from '@/components/home/FaqSection'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { WavyDivider } from '@/components/common/WavyDivider'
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
    'G8G Media is a creative media and digital brand growth company helping brands build, manage, and grow their online presence through social media management, content creation, video production, CGI, and brand strategy.',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'en-US': SITE_URL,
      'en-GB': SITE_URL,
      'en-AE': SITE_URL,
      'en-IN': SITE_URL,
      'x-default': SITE_URL,
    },
  },
  openGraph: {
    title: 'G8G Media | Creative Media & Digital Brand Growth',
    description:
      'G8G Media is a creative media and digital brand growth company helping brands build, manage, and grow their online presence through social media management, content creation, video production, CGI, and brand strategy.',
    url: `${SITE_URL}/`,
    images: ['/g8g-media-logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'G8G Media | Creative Media & Digital Brand Growth',
    description:
      'G8G Media is a creative media and digital brand growth company helping brands build, manage, and grow their online presence through social media management, content creation, video production, CGI, and brand strategy.',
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
    <main id="main-content" className="bg-white min-h-screen">
      {/* JSON-LD Structured Data (SEO + AEO + GEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([orgSchema, webSchema, faqSchema, processSchema]),
        }}
      />

      {/* 1. HERO */}
      <ShowcaseHero />

      <WavyDivider index={0} />

      {/* 2. TYPE OF WORK */}
      <TypeOfWorkBanner />

      <WavyDivider index={1} />

      {/* 3. FEATURED PROJECTS */}
      <ShowcaseProjectList projects={projects} />

      <WavyDivider index={2} />

      {/* 4. CRAFT MEETS DIRECTION */}
      <OurTeamPartnersSection />

      <WavyDivider index={3} />

      {/* 5. OUR SERVICES — Capability Strip */}
      <OurServicesStrip />

      <WavyDivider index={4} />

      {/* 6. PROCESS — 4-Step Workflow */}
      <ProcessStrip />

      <WavyDivider index={5} />

      {/* 7. OUR STUDIO */}
      <OurStudioSection />

      <WavyDivider index={6} />

      {/* 8. TRUSTED BY MODERN BRANDS */}
      <BrandsBar />

      <WavyDivider index={7} />

      {/* 9. FAQ ACCORDION */}
      <FaqSection />

      <WavyDivider index={8} />

      {/* 10. FINAL CTA BANNER */}
      <ClosingCTA
        headline="Ready to Build Your Brand Online?"
        supportingCopy="Share what you're building or growing. We'll help you shape the right plan across social media management, creative content, video and CGI, or brand strategy."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
      />

      {/* 12. STICKY MOBILE CTA — Appears on scroll past hero on mobile devices */}
      <StickyMobileCTA />
    </main>
  )
}
