import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { BlogArticleHeader } from '@/components/blog/BlogArticleHeader'
import { BlogRichText } from '@/components/blog/BlogRichText'
import { BlogRelatedPosts } from '@/components/blog/BlogRelatedPosts'
import { BlogTableOfContents } from '@/components/blog/BlogTableOfContents'
import { getPostBySlugForView, getPublishedPostSlugs } from '@/lib/cms/blog'
import { extractTocFromLexical } from '@/lib/cms/blogToc'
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
      { name: 'G8G Journal', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ],
    SITE_URL,
  )

  const showToc = Boolean(post.showTableOfContents)
  const toc = showToc ? extractTocFromLexical(post.content) : null
  const hasToc = Boolean(toc && toc.headings.length > 0)

  return (
    <main id="main-content" className="pt-20 bg-white flex-1 py-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleSchema, breadcrumbSchema]),
        }}
      />

      <div
        className={`mx-auto pb-16 ${
          hasToc
            ? 'w-[min(100%-32px,1000px)] lg:grid lg:grid-cols-[minmax(0,680px)_240px] lg:gap-12 lg:items-start lg:justify-center'
            : 'w-[min(100%-32px,680px)]'
        }`}
      >
        <article className="min-w-0">
          <BlogArticleHeader post={post} />

          {hasToc && toc && (
            <BlogTableOfContents
              headings={toc.headings}
              sections={toc.sections}
              variant="mobile"
            />
          )}

          <BlogRichText content={post.content} />

          {/* Editorial Governance + Services / Enquiry Footer */}
          <section className="mt-12 pt-8 border-t border-[#E9E6EB] space-y-6" aria-label="Related services and editorial notes">
            <div className="rounded-2xl border border-[#EE82FB]/30 bg-[#FDF2FA]/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF2E79]">
                  Work with G8G Media
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-[#111111]">
                  Need video, 3D Animation, or ongoing social management?
                </h2>
                <p className="mt-1 text-xs text-[#62616A]">
                  Explore our production and brand growth capabilities or share your project brief.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  href="/services/video-production"
                  className="rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF2E79]/50 px-4 py-2 text-xs font-semibold text-[#111111] transition-colors"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] hover:bg-[#262626] text-white px-4 py-2 text-xs font-semibold transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <p className="text-[11px] text-[#62616A] leading-relaxed">
              Published in{' '}
              <Link href="/blog" className="underline text-[#111111] hover:text-[#FF2E79]">
                G8G Journal
              </Link>
              . Read our{' '}
              <Link href="/blog#editorial-policy" className="underline text-[#111111] hover:text-[#FF2E79]">
                Editorial Policy
              </Link>{' '}
              and{' '}
              <Link href="/blog#corrections-policy" className="underline text-[#111111] hover:text-[#FF2E79]">
                Corrections Policy
              </Link>
              , or browse{' '}
              <Link href="/work" className="underline text-[#111111] hover:text-[#FF2E79]">
                selected case studies
              </Link>
              .
            </p>
          </section>

          <BlogRelatedPosts posts={post.relatedPosts} />
        </article>

        {hasToc && toc && (
          <BlogTableOfContents
            headings={toc.headings}
            sections={toc.sections}
            variant="desktop"
          />
        )}
      </div>
    </main>
  )
}
