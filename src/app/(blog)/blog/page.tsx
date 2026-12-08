import React from 'react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { BlogHubHero } from '@/components/blog/BlogHubHero'
import { BlogProjectGrid } from '@/components/blog/BlogProjectGrid'
import { BlogArticleGrid } from '@/components/blog/BlogArticleGrid'
import { BlogScopeSection } from '@/components/blog/BlogScopeSection'
import { BlogBookingSection } from '@/components/blog/BlogBookingSection'
import { getBlogCategories, getPublishedPosts } from '@/lib/cms/blog'
import { getProjectsForView } from '@/lib/cms/projects'
import { getBlogCollectionSchema, getBreadcrumbSchema } from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'

export const revalidate = 60

export const metadata: Metadata = {
  title: {
    absolute: 'Blog & Production Insights | G8G Media',
  },
  description:
    'Explore production breakdowns, CGI workflows, AI-assisted video insights, and Instagram & LinkedIn brand growth guides from G8G Media.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: 'Blog & Production Insights | G8G Media',
    description:
      'Explore production breakdowns, CGI workflows, AI-assisted video insights, and Instagram & LinkedIn brand growth guides from G8G Media.',
    url: `${SITE_URL}/blog`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'G8G Media Blog & Production Insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog & Production Insights | G8G Media',
    description:
      'Explore production breakdowns, CGI workflows, AI-assisted video insights, and Instagram & LinkedIn brand growth guides from G8G Media.',
    images: ['/g8g-media-logo.png'],
  },
}

interface BlogPageProps {
  searchParams?: Promise<{ category?: string; page?: string }>
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedParams = searchParams ? await searchParams : {}
  const categorySlug =
    typeof resolvedParams.category === 'string' && resolvedParams.category.trim().length > 0
      ? resolvedParams.category.trim()
      : undefined
  const parsedPage = Number(resolvedParams.page)
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? Math.floor(parsedPage) : 1

  const { isEnabled: isDraftPreview } = await draftMode()
  const [categories, paginated, projects] = await Promise.all([
    getBlogCategories(),
    getPublishedPosts({ categorySlug, page, limit: 6 }),
    getProjectsForView({ includeDrafts: isDraftPreview }),
  ])

  const collectionSchema = getBlogCollectionSchema(paginated.posts, SITE_URL)
  const breadcrumbSchema = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ],
    SITE_URL,
  )

  return (
    <main id="main-content" className="bg-[#F7F7F8] flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([collectionSchema, breadcrumbSchema]),
        }}
      />

      <BlogHubHero />

      <BlogProjectGrid projects={projects} />

      <BlogArticleGrid
        paginated={paginated}
        categories={categories}
        activeCategorySlug={categorySlug}
      />

      <BlogScopeSection />

      <BlogBookingSection />
    </main>
  )
}
