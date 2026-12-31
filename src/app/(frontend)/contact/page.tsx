import React from 'react'
import type { Metadata } from 'next'
import { PageContainer } from '@/components/layout/PageContainer'
import { ContactForm } from '@/components/contact/ContactForm'
import { BlurReveal } from '@/components/motion/BlurReveal'
import { TextReveal } from '@/components/motion/TextReveal'
import { getBreadcrumbSchema, getContactPageSchema } from '@/lib/structuredData'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: {
    absolute: 'Contact G8G Media | Start a Project',
  },
  description:
    'Start a conversation with G8G Media about social media management, Instagram and LinkedIn growth, content creation, video production, 3D animation, or brand strategy.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact G8G Media | Start a Project',
    description:
      'Start a conversation with G8G Media about social media management, Instagram and LinkedIn growth, content creation, video production, 3D animation, or brand strategy.',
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
      'Start a conversation with G8G Media about social media management, Instagram and LinkedIn growth, content creation, video production, 3D animation, or brand strategy.',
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
    <main id="main-content" className="pt-24 pb-16 bg-soft-white flex-1">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([contactPageSchema, breadcrumbs]) }}
      />

      <section className="pt-6 pb-8 md:pt-10 md:pb-12">
        <PageContainer>
          {/* Minimal Page Header */}
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
            <BlurReveal y={14} blur={6}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-3.5 py-1 font-body text-label font-bold uppercase tracking-[0.16em] text-brand-burnt mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
                Start an Enquiry
              </span>
            </BlurReveal>

            <TextReveal
              as="h1"
              segments={[
                { text: "Let's Build Your Brand" },
                { text: 'Online Together.', className: 'text-brand-orange' },
              ]}
              className="font-display text-display-xl font-bold tracking-[-0.02em] text-ink leading-[0.98]"
            />

            <BlurReveal delay={0.14} y={16} blur={6}>
              <p className="mt-4 font-body text-sm sm:text-base text-warm-grey leading-relaxed">
                Share what you&apos;re looking to build in three quick steps, or email us directly at{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-ink font-semibold underline decoration-border-warm underline-offset-4 hover:text-brand-orange transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </BlurReveal>
          </div>

          {/* Focused Three-Step Enquiry Experience */}
          <BlurReveal delay={0.18} y={24} blur={8} className="max-w-2xl mx-auto">
            <ContactForm />
          </BlurReveal>
        </PageContainer>
      </section>
    </main>
  )
}
