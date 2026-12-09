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

      <ServicesLandingView />
    </main>
  )
}
