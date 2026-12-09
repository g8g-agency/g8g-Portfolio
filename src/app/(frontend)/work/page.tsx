import React from 'react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { WorkLandingView } from '@/components/portfolio/WorkLandingView'
import { getProjectsForView } from '@/lib/cms/projects'
import { getBreadcrumbSchema, getPortfolioCollectionSchema } from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Selected Work & Brand Campaigns',
  description:
    'Explore selected brand films, 3D CGI, product commercials, and creative campaigns by G8G Media across hospitality, real estate, F&B, travel, and tech.',
  alternates: {
    canonical: `${SITE_URL}/work`,
  },
  openGraph: {
    title: 'Selected Work & Brand Campaigns | G8G Media',
    description:
      'Explore selected brand films, 3D CGI, product commercials, and creative campaigns by G8G Media across hospitality, real estate, F&B, travel, and tech.',
    url: `${SITE_URL}/work`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Selected Work & Brand Campaigns | G8G Media',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selected Work & Brand Campaigns | G8G Media',
    description:
      'Explore selected brand films, commercials, product videos, and visual concepts by G8G Media across hospitality, real estate, F&B, travel, and tech.',
    images: ['/g8g-media-logo.png'],
  },
}

export default async function WorkPage() {
  const origin = SITE_URL
  const { isEnabled: isDraftPreview } = await draftMode()
  const projects = await getProjectsForView({ includeDrafts: isDraftPreview })

  const portfolioSchema = getPortfolioCollectionSchema(projects, origin)
  const breadcrumbs = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Work', path: '/work' },
    ],
    origin,
  )

  return (
    <main id="main-content" className="pt-20 bg-white">
      {/* JSON-LD Structured Data (SEO + AEO Work Collection) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([portfolioSchema, breadcrumbs]) }}
      />

      <WorkLandingView projects={projects} />
    </main>
  )
}
