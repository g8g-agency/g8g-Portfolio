import React from 'react'
import type { Metadata } from 'next'
import { ServicesLandingView } from '@/components/services/ServicesLandingView'
import { serviceFAQs } from '@/data/mediaServices'
import {
  getVideoProductionServiceSchema,
  getBreadcrumbSchema,
  getFaqSchema,
  getProductionProcessSchema,
} from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'Commercial Video Production & Brand Films',
  description:
    'Commercial video production company crafting brand films, product commercials, 3D CGI animation, and motion graphics for digital campaigns.',
  alternates: {
    canonical: `${SITE_URL}/services/video-production`,
  },
  openGraph: {
    title: 'Commercial Video Production & Brand Films | G8G Media',
    description:
      'Commercial video production company crafting brand films, product commercials, 3D CGI animation, and motion graphics for digital campaigns.',
    url: `${SITE_URL}/services/video-production`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'G8G Media — Commercial Video Production & Brand Films',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Video Production & Brand Films | G8G Media',
    description:
      'Commercial video production company crafting brand films, product commercials, 3D CGI animation, and motion graphics for digital campaigns.',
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
      { name: 'Services', path: '/services' },
      { name: 'Video Production', path: '/services/video-production' },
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

      <ServicesLandingView />
    </main>
  )
}
