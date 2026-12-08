import React from 'react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { BlogArticleHeader } from '@/components/blog/BlogArticleHeader'
import { BlogRichText } from '@/components/blog/BlogRichText'
import { BlogRelatedPosts } from '@/components/blog/BlogRelatedPosts'
import { getPostBySlugForView, getPublishedPostSlugs } from '@/lib/cms/blog'
import { getBlogPostingSchema, getBreadcrumbSchema } from '@/lib/structuredData'
import { SITE_URL } from '@/lib/siteConfig'

export const revalidate = 60

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getPublishedPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const { isEnabled: isDraftPreview } = await draftMode()
  const post = await getPostBySlugForView(slug, { includeDrafts: isDraftPreview })

  if (!post) {
    return {
      title: { absolute: 'Article Not Found | G8G Media' },
      robots: { index: false, follow: false },
    }
  }

  const canonicalUrl = post.canonicalUrl || `${SITE_URL}/blog/${post.slug}`
  const rawTitle = post.seoTitle || post.title
  const cleanTitle = rawTitle.replace(/\s*\|\s*G8G Media\s*$/i, '')
  const fullTitle = `${cleanTitle} | G8G Media`
  const description = post.seoDescription || post.excerpt
  const ogImage = post.ogImagePath || post.featuredImagePath || '/g8g-media-logo.png'

  return {
    title: cleanTitle,
    description,
    keywords: post.tags.length > 0 ? post.tags : undefined,
    robots: post.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      title: fullTitle,
      description,
      url: canonicalUrl,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.authorName],
      images: [
        {
          url: ogImage,
          width: post.featuredImageWidth || 1200,
          height: post.featuredImageHeight || 630,
          alt: post.featuredImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  }
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params
  const { isEnabled: isDraftPreview } = await draftMode()
  const post = await getPostBySlugForView(slug, { includeDrafts: isDraftPreview })

  if (!post) {
    notFound()
  }

  const articleSchema = getBlogPostingSchema(post, SITE_URL)
  const breadcrumbSchema = getBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ],
    SITE_URL,
  )

  return (
    <main id="main-content" className="bg-white flex-1 py-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleSchema, breadcrumbSchema]),
        }}
      />

      <article className="mx-auto w-[min(100%-32px,680px)] pb-16">
        <BlogArticleHeader post={post} />

        <BlogRichText content={post.content} />

        <BlogRelatedPosts posts={post.relatedPosts} />
      </article>
    </main>
  )
}
