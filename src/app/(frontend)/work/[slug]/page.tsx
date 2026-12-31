import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { CaseStudyHero } from '@/components/portfolio/CaseStudyHero'
import { ProjectMedia } from '@/components/portfolio/ProjectMedia'
import { CaseStudySection } from '@/components/portfolio/CaseStudySection'
import { CaseStudyStoryAlternating } from '@/components/portfolio/CaseStudyStoryAlternating'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { WavyDivider } from '@/components/common/WavyDivider'
import { CASE_STUDY_ENHANCEMENTS } from '@/data/caseStudyEnhancements'
import {
  getProjectBySlugForView,
  getProjectsForView,
  getPublishedProjectSlugs,
} from '@/lib/cms/projects'
import {
  getBreadcrumbSchema,
  getCaseStudySchema,
  getFaqSchema,
} from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getPublishedProjectSlugs()
  return slugs.map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { isEnabled: isDraftPreview } = await draftMode()
  const project = await getProjectBySlugForView(slug, { includeDrafts: isDraftPreview })

  if (!project) {
    return {
      title: {
        absolute: 'Project Not Found | G8G Media',
      },
    }
  }

  const enhancement = CASE_STUDY_ENHANCEMENTS[project.slug]
  const origin = SITE_URL
  const canonicalUrl = project.canonicalUrl || `${origin}/work/${project.slug}`
  const rawTitle = enhancement?.seoTitle || project.seoTitle || `${project.title} | Case Study`
  const metaTitle = rawTitle.replace(/\s*\|\s*G8G Media\s*$/i, '')
  const fullMetaTitle = `${metaTitle} | G8G Media`
  const metaDescription =
    enhancement?.seoDescription || project.seoDescription || project.description
  const ogImage = project.ogImage || project.thumbnail || '/g8g-media-logo.png'

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: [
      project.categoryLabel,
      project.title,
      ...(enhancement?.location ? [enhancement.location] : []),
      'G8G Media Case Study',
      ...project.deliverables,
      ...project.technologies,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'video.other',
      title: fullMetaTitle,
      description: metaDescription,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: enhancement?.heroHeadline || project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullMetaTitle,
      description: metaDescription,
      images: [ogImage],
    },
  }
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const { isEnabled: isDraftPreview } = await draftMode()
  const project = await getProjectBySlugForView(slug, { includeDrafts: isDraftPreview })

  if (!project) {
    notFound()
  }

  const enhancement = CASE_STUDY_ENHANCEMENTS[project.slug]
  const origin = SITE_URL
  const allProjects = await getProjectsForView({ includeDrafts: isDraftPreview })

  const relatedProjects = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3)

  const caseStudySchema = getCaseStudySchema(project, origin, {
    location: enhancement?.location,
    headlineOverride: enhancement?.heroHeadline,
    descriptionOverride: enhancement?.heroSummary,
  })
  const breadcrumbSchema = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Work', path: '/work' },
      { name: project.title, path: `/work/${project.slug}` },
    ],
    origin,
  )
  const faqSchema =
    enhancement?.faqs && enhancement.faqs.length > 0
      ? getFaqSchema(enhancement.faqs, origin)
      : null

  const jsonLdPayload = [
    caseStudySchema,
    breadcrumbSchema,
    ...(faqSchema ? [faqSchema] : []),
  ]

  return (
    <main id="main-content" className="bg-white">
      {/* JSON-LD Structured Data (SEO + AEO + GEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdPayload),
        }}
      />

      {/* ── A. PROJECT HERO ─────────────────────────────────── */}
      <CaseStudyHero project={project} enhancement={enhancement} />

      <WavyDivider index={0} />

      {/* ── B. MAIN VIDEO PRESENTATION ──────────────────────── */}
      <section className="py-10 md:py-14 bg-bg-subtle border-b border-border-subtle">
        <PageContainer>
          <div className="max-w-5xl mx-auto">
            <ProjectMedia project={project} />
          </div>
        </PageContainer>
      </section>

      {/* ── B2. SINGLE CLIENT LOGO ──────────────────────────── */}
      {enhancement && (
        <section
          aria-label="Featured Client"
          className="py-8 md:py-10 bg-white border-b border-border-subtle"
        >
          <PageContainer>
            <div className="flex flex-col items-center justify-center text-center gap-3">
              <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
                Featured Client
              </span>
              <div className="flex items-center justify-center py-1">
                <img
                  src={enhancement.clientLogo.src}
                  alt={enhancement.clientLogo.alt}
                  className={`h-10 sm:h-12 w-auto max-w-[200px] object-contain ${
                    enhancement.clientLogo.invertOnLight ? 'brightness-0' : ''
                  }`}
                />
              </div>
            </div>
          </PageContainer>
        </section>
      )}

      <WavyDivider index={1} />

      {/* ── C. ALTERNATING EDITORIAL PROJECT STORY (01–05) ──── */}
      {enhancement && (
        <CaseStudyStoryAlternating project={project} enhancement={enhancement} />
      )}

      <WavyDivider index={2} />

      {/* ── H. RELEVANT SERVICES ────────────────────────────── */}
      {enhancement?.relevantServices && enhancement.relevantServices.length > 0 && (
        <section className="py-14 md:py-16 bg-bg-subtle border-b border-border-subtle" aria-labelledby="relevant-services-heading">
          <PageContainer>
            <div className="max-w-2xl mb-8">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-accent block mb-2">
                06 · Connected Capabilities
              </span>
              <h2
                id="relevant-services-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
              >
                Relevant G8G Media Services
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {enhancement.relevantServices.map((svc) => (
                <Link
                  key={svc.label}
                  href={svc.href}
                  className="group p-6 rounded-2xl bg-white border border-border-subtle hover:border-accent/40 shadow-sm hover:shadow-card transition-all duration-200 flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-text-primary group-hover:text-accent transition-colors">
                      {svc.label}
                    </h3>
                    <p className="mt-1.5 font-body text-xs sm:text-sm text-text-muted leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-text-primary group-hover:text-accent transition-colors">
                    <span>Explore Service</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </PageContainer>
        </section>
      )}

      <WavyDivider index={3} />

      {/* ── I. PROJECT FAQ (AEO) ────────────────────────────── */}
      {enhancement?.faqs && enhancement.faqs.length > 0 && (
        <CaseStudySection
          eyebrow="07 · Project Q&A"
          title="Project Questions Answered"
          id="faq"
        >
          <div className="space-y-4 max-w-2xl">
            {enhancement.faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-5 rounded-2xl bg-bg-subtle border border-border-subtle"
              >
                <h3 className="font-display text-base font-semibold text-text-primary">
                  {faq.question}
                </h3>
                <p className="mt-2 font-body text-sm text-text-muted leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </CaseStudySection>
      )}

      <WavyDivider index={4} />

      {/* ── J. RELATED PROJECTS ─────────────────────────────── */}
      {relatedProjects.length > 0 && (
        <section className="py-14 md:py-16 bg-white border-b border-border-subtle" aria-labelledby="related-projects-heading">
          <PageContainer>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-accent block mb-2">
                  More Selected Work
                </span>
                <h2
                  id="related-projects-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-tight"
                >
                  Related Projects
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-semibold text-text-primary hover:text-accent transition-colors"
              >
                <span>View All Work</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/work/${rel.slug}`}
                  className="group rounded-2xl bg-white border border-border-subtle hover:border-accent/40 p-3.5 shadow-sm hover:shadow-card transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-video w-full rounded-xl overflow-hidden bg-bg-subtle">
                      {rel.thumbnail ? (
                        <img
                          src={rel.thumbnail}
                          alt={`${rel.title} — ${rel.categoryLabel}`}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-text-muted">
                          {rel.categoryLabel}
                        </div>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-text-primary group-hover:text-accent transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-1 font-body text-xs text-text-muted line-clamp-2 leading-relaxed">
                      {rel.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-border-subtle/70 flex items-center justify-between text-xs font-display font-semibold text-text-primary group-hover:text-accent">
                    <span>{rel.categoryLabel}</span>
                    <ArrowUpRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </PageContainer>
        </section>
      )}

      <WavyDivider index={5} />

      {/* ── K. CLOSING INQUIRY CTA ──────────────────────────── */}
      <ClosingCTA
        headline={`Interested in a project like ${project.title.split('·')[0].trim()}?`}
        supportingCopy="Share your goals across social media management, creative content, video production, 3D animation, or brand strategy."
        primaryLabel="Start a Project"
        primaryHref={`/contact?project=${project.slug}`}
        secondaryLabel="Explore More Work"
        secondaryHref="/work"
      />
    </main>
  )
}
