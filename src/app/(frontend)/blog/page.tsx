import React from 'react'
import type { Metadata } from 'next'
import { BlogEditorialHub } from '@/components/blog/BlogEditorialHub'
import { getBlogCategories, getPublishedPosts } from '@/lib/cms/blog'
import { getBlogCollectionSchema, getBreadcrumbSchema } from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'

export const revalidate = 60

export const metadata: Metadata = {
  title: {
    absolute: 'G8G Journal — Brand Growth, Video & 3D Animation Insights | G8G Media',
  },
  description:
    'Practical guides, creative insights and industry trends from G8G Journal to help brands grow with social media management, content creation, video, 3D animation, and brand strategy.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: 'G8G Journal — Brand Growth, Video & 3D Animation Insights | G8G Media',
    description:
      'Practical guides, creative insights and industry trends from G8G Journal to help brands grow with social media management, content creation, video, 3D animation, and brand strategy.',
    url: `${SITE_URL}/blog`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'G8G Journal — Brand Growth, Video & 3D Animation Insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'G8G Journal — Brand Growth, Video & 3D Animation Insights | G8G Media',
    description:
      'Practical guides, creative insights and industry trends from G8G Journal to help brands grow with social media management, content creation, video, 3D animation, and brand strategy.',
    images: ['/g8g-media-logo.png'],
  },
}

interface BlogPageProps {
  searchParams?: Promise<{ category?: string; page?: string; q?: string }>
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedParams = searchParams ? await searchParams : {}
  const categorySlug =
    typeof resolvedParams.category === 'string' && resolvedParams.category.trim().length > 0
      ? resolvedParams.category.trim()
      : undefined
  const searchQuery =
    typeof resolvedParams.q === 'string' && resolvedParams.q.trim().length > 0
      ? resolvedParams.q.trim()
      : undefined
  const parsedPage = Number(resolvedParams.page)
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? Math.floor(parsedPage) : 1

  const [categories, paginated] = await Promise.all([
    getBlogCategories(),
    getPublishedPosts({ categorySlug, searchQuery, page, limit: 7 }),
  ])

  const collectionSchema = getBlogCollectionSchema(paginated.posts, SITE_URL)
  const breadcrumbSchema = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'G8G Journal', path: '/blog' },
    ],
    SITE_URL,
  )

  return (
    <main id="main-content" className="pt-16 bg-soft-white flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([collectionSchema, breadcrumbSchema]),
        }}
      />

      <BlogEditorialHub
        paginated={paginated}
        categories={categories}
        activeCategorySlug={categorySlug}
        searchQuery={searchQuery}
      />
    </main>
  )
}
