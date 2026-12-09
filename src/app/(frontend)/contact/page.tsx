import React from 'react'
import type { Metadata } from 'next'
import { PageContainer } from '@/components/layout/PageContainer'
import { ContactForm } from '@/components/contact/ContactForm'
import { WavyDivider } from '@/components/common/WavyDivider'
import { getBreadcrumbSchema, getContactPageSchema } from '@/lib/structuredData'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: {
    absolute: 'Contact G8G Media | Start a Project',
  },
  description:
    'Start a conversation with G8G Media about social media management, Instagram and LinkedIn growth, content creation, video production, CGI, or brand strategy.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact G8G Media | Start a Project',
    description:
      'Start a conversation with G8G Media about social media management, Instagram and LinkedIn growth, content creation, video production, CGI, or brand strategy.',
    url: `${SITE_URL}/contact`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Contact G8G Media — Start a Project',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact G8G Media | Start a Project',
    description:
      'Start a conversation with G8G Media about social media management, Instagram and LinkedIn growth, content creation, video production, CGI, or brand strategy.',
    images: ['/g8g-media-logo.png'],
  },
}

export default function ContactPage() {
  const origin = SITE_URL
  const contactPageSchema = getContactPageSchema(origin)
  const breadcrumbs = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    origin,
  )

  return (
    <main id="main-content" className="pt-24 pb-16 bg-white flex-1">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([contactPageSchema, breadcrumbs]) }}
      />

      <section className="pt-6 pb-8 md:pt-10 md:pb-12">
        <PageContainer>
          {/* Minimal Page Header */}
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-accent mb-3">
              Start an Enquiry
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-[1.08]">
              Let&apos;s Build Your Brand{' '}
              <span className="gradient-text-brand">Online Together.</span>
            </h1>
            <p className="mt-4 font-body text-sm sm:text-base text-text-muted leading-relaxed">
              Share what you&apos;re looking to build in three quick steps, or email us directly at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-text-primary font-medium underline decoration-border-subtle underline-offset-4 hover:text-accent transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          {/* Focused Three-Step Enquiry Experience */}
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </PageContainer>
      </section>

      <WavyDivider index={0} />
    </main>
  )
}
