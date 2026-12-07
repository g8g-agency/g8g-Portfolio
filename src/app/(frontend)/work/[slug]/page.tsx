import React from 'react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { PageContainer } from '@/components/layout/PageContainer'
import { CaseStudyHero } from '@/components/portfolio/CaseStudyHero'
import { ProjectMedia } from '@/components/portfolio/ProjectMedia'
import { CaseStudySection } from '@/components/portfolio/CaseStudySection'
import { NextProject } from '@/components/portfolio/NextProject'
import { ClosingCTA } from '@/components/sections/ClosingCTA'
import { WavyDivider } from '@/components/common/WavyDivider'
import {
  getProjectBySlugForView,
  getProjectsForView,
  getPublishedProjectSlugs,
} from '@/lib/cms/projects'
import { getCaseStudySchema, getVideoObjectSchema, getBreadcrumbSchema } from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'

export const revalidate = 60
import { CheckCircle2, ShieldCheck } from 'lucide-react'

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
      title: 'Project Not Found | G8G Media',
    }
  }

  const origin = SITE_URL
  const canonicalUrl = project.canonicalUrl || `${origin}/work/${project.slug}`
  const rawTitle = project.seoTitle || `${project.title} | Case Study`
  const metaTitle = rawTitle.replace(/\s*\|\s*G8G Media\s*$/i, '')
  const fullMetaTitle = `${metaTitle} | G8G Media`
  const metaDescription = project.seoDescription || project.description
  const ogImage = project.ogImage || project.thumbnail || '/g8g-media-logo.png'

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: [
      project.categoryLabel,
      project.title,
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
          alt: project.title,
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

  const origin = SITE_URL
  const allProjects = await getProjectsForView({ includeDrafts: isDraftPreview })
  const nextProject =
    (project.nextSlug
      ? await getProjectBySlugForView(project.nextSlug, { includeDrafts: isDraftPreview })
      : undefined) ||
    allProjects.find((p) => p.slug !== project.slug) ||
    allProjects[0]

  const caseStudySchema = getCaseStudySchema(project, origin)
  const videoObjectSchema = getVideoObjectSchema(project, origin)
  const breadcrumbSchema = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Work', path: '/work' },
      { name: project.title, path: `/work/${project.slug}` },
    ],
    origin,
  )

  return (
    <main id="main-content" className="bg-white">
      {/* JSON-LD Structured Data (SEO + AEO Video Carousel) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([caseStudySchema, videoObjectSchema, breadcrumbSchema]),
        }}
      />

      {/* ── A. PROJECT HERO ─────────────────────────────────── */}
      <CaseStudyHero project={project} />

      {/* Organic Wavy Divider */}
      <WavyDivider index={0} />

      {/* ── B. MEDIA PRESENTATION FRAME ─────────────────────── */}
      <section className="py-12 md:py-20 relative bg-bg-primary">
        <PageContainer>
          <div className="max-w-5xl mx-auto">
            <ProjectMedia project={project} />
          </div>
        </PageContainer>
      </section>

      {/* ── C. CREATIVE BRIEF & CONTEXT ───────────────────────── */}
      {project.challenge && project.challenge.trim().length > 0 && (
        <>
          <WavyDivider index={1} />
          <CaseStudySection
            eyebrow="Phase 01 · Production Context"
            title="Creative Brief & Context"
            id="challenge"
          >
            <div className="space-y-6">
              <p className="text-base sm:text-lg text-text-muted leading-relaxed">
                {project.challenge}
              </p>
            </div>
          </CaseStudySection>
        </>
      )}

      {/* Organic Wavy Divider */}
      <WavyDivider index={2} />

      {/* ── D. CREATIVE DIRECTION & EXECUTION ────────────────── */}
      <CaseStudySection
        eyebrow="Phase 02 · Execution"
        title="Creative Direction & Execution"
        altBg
        id="solution"
        aside={
          <div className="p-6 rounded-md bg-bg-primary border border-border-subtle flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Production Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-bg-secondary text-xs font-mono text-text-primary border border-border-subtle"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        }
      >
        <div className="space-y-6">
          <p className="text-base sm:text-lg text-text-muted leading-relaxed">
            {project.solution}
          </p>

          {/* Deliverables checklist */}
          <div className="pt-4 border-t border-border-subtle">
            <h4 className="font-display text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Master Deliverables Included:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-3.5 rounded bg-bg-primary border border-border-subtle"
                >
                  <CheckCircle2 size={16} className="text-accent flex-shrink-0" />
                  <span className="text-xs font-medium text-text-primary">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CaseStudySection>

      {/* ── E. VERIFIED OUTCOMES ─────────────────────────────── */}
      {project.results && project.results.length > 0 && (
        <>
          <WavyDivider index={3} />
          <CaseStudySection
            eyebrow="Phase 03 · Production Highlights"
            title="Production Highlights"
            id="results"
          >
            <div className="space-y-4">
              {project.results.map((res, i) => (
                <div
                  key={i}
                  className="p-5 rounded-md bg-bg-secondary border border-border-subtle flex items-start gap-4"
                >
                  <ShieldCheck size={20} className="text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-text-primary leading-relaxed">
                      {res.description}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                      Verified Specification Standard
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CaseStudySection>
        </>
      )}

      {/* Organic Wavy Divider */}
      <WavyDivider index={4} />

      {/* ── F. NEXT CASE STUDY SEQUENCING ────────────────────── */}
      <NextProject nextProject={nextProject} />

      {/* Organic Wavy Divider */}
      <WavyDivider index={5} />

      {/* ── G. CLOSING INQUIRY CTA ──────────────────────────── */}
      <ClosingCTA
        headline={`Ready to create a film like ${project.title.split('·')[0].trim()}?`}
        supportingCopy="Share your goals, target channels, and creative vision. We will help shape the right approach."
        primaryLabel="Start a Project"
        primaryHref={`/contact?project=${project.slug}`}
        secondaryLabel="Explore More Work"
        secondaryHref="/work"
      />
    </main>
  )
}
