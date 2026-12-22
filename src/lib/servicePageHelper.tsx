import React from 'react'
import type { Metadata } from 'next'
import { DedicatedServiceView } from '@/components/services/DedicatedServiceView'
import { DEDICATED_SERVICE_PAGES, type DedicatedServicePageData } from '@/data/servicePages'
import {
  getBreadcrumbSchema,
  getDedicatedServiceSchema,
  getFaqSchema,
} from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'

export function buildDedicatedServiceMetadata(
  slug: DedicatedServicePageData['slug'],
): Metadata {
  const service = DEDICATED_SERVICE_PAGES[slug]
  const canonicalUrl = `${SITE_URL}/services/${service.slug}`
  const fullTitle = `${service.seoTitle} | G8G Media`

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description: service.seoDescription,
      url: canonicalUrl,
      images: [
        {
          url: service.heroImage.src,
          width: 1200,
          height: 750,
          alt: service.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: service.seoDescription,
      images: [service.heroImage.src],
    },
  }
}

export function renderDedicatedServicePage(slug: DedicatedServicePageData['slug']) {
  const service = DEDICATED_SERVICE_PAGES[slug]
  const origin = SITE_URL

  const serviceSchema = getDedicatedServiceSchema(
    {
      slug: service.slug,
      name: service.seoTitle,
      serviceType: service.serviceType,
      description: service.seoDescription,
      deliverables: service.deliverables,
    },
    origin,
  )
  const faqSchema = getFaqSchema(service.faqs, `${origin}/services/${service.slug}`)
  const breadcrumbSchema = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.breadcrumbLabel, path: `/services/${service.slug}` },
    ],
    origin,
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceSchema, faqSchema, breadcrumbSchema]),
        }}
      />
      <DedicatedServiceView service={service} />
    </>
  )
}
