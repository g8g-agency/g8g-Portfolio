import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { BlogCategoryItem, BlogPostItem, PaginatedBlogPosts } from '@/lib/cms/blog'

interface BlogArticleGridProps {
  paginated: PaginatedBlogPosts
  categories: BlogCategoryItem[]
  activeCategorySlug?: string
}

export function BlogArticleGrid({
  paginated,
  categories,
  activeCategorySlug,
}: BlogArticleGridProps) {
  const { posts, page, totalPages, hasPrevPage, hasNextPage } = paginated

  const buildPageHref = (targetPage: number, cat?: string) => {
    const params = new URLSearchParams()
    if (cat) params.set('category', cat)
    if (targetPage > 1) params.set('page', String(targetPage))
    const qs = params.toString()
    return qs ? `/blog?${qs}` : '/blog'
  }

  return (
    <section className="py-12 sm:py-16" aria-labelledby="blog-articles-heading">
      <div className="mx-auto w-[min(100%-32px,1120px)]">
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-block rounded-full bg-white border border-[#E5E7EB] px-3 py-1 text-[11px] font-medium text-[#62616A] mb-3">
            Journal &amp; Guides
          </span>
          <h2
            id="blog-articles-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]"
          >
            Insights &amp; Production Breakdowns
          </h2>
        </div>

        {/* Category Filters (SEO-safe links) */}
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <Link
              href="/blog"
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                !activeCategorySlug
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#62616A] border-[#E5E7EB] hover:text-[#111111]'
              }`}
            >
              All Topics
            </Link>
            {categories.map((cat) => {
              const active = activeCategorySlug === cat.slug
              return (
                <Link
                  key={cat.id}
                  href={`/blog?category=${encodeURIComponent(cat.slug)}`}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#62616A] border-[#E5E7EB] hover:text-[#111111]'
                  }`}
                >
                  {cat.name}
                </Link>
              )
            })}
          </div>
        )}

        {posts.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#E5E7EB] p-8 sm:p-12 text-center max-w-2xl mx-auto">
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#111111]">
              Editorial Articles Coming Soon
            </h3>
            <p className="mt-2 text-sm text-[#62616A] leading-relaxed">
              {activeCategorySlug
                ? 'No published articles are available in this category yet.'
                : 'New production breakdowns, 3D animation workflows, and social content guides from G8G Media will appear here once published.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {activeCategorySlug && (
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center rounded-lg bg-white border border-[#E5E7EB] text-[#111111] text-xs font-medium px-4 py-2"
                >
                  Reset Filter
                </Link>
              )}
              <Link
                href="/work"
                className="inline-flex items-center justify-center rounded-lg bg-[#111111] text-white text-xs font-medium px-4 py-2"
              >
                Explore Case Studies
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post: BlogPostItem) => (
                <article
                  key={post.id}
                  className="rounded-xl bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] p-4 transition-all hover:shadow-[0_4px_24px_-2px_rgba(17,18,21,0.06)] flex flex-col justify-between"
                >
                  <div>
                    <Link href={`/blog/${post.slug}`} className="block">
                      <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#F3F4F6] border border-[#E9E6EB]">
                        {post.featuredImagePath ? (
                          <img
                            src={post.featuredImagePath}
                            alt={post.featuredImageAlt}
                            width={post.featuredImageWidth}
                            height={post.featuredImageHeight}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-[#62616A]">
                            G8G Media Journal
                          </div>
                        )}
                      </div>
                    </Link>

                    <div className="mt-3.5">
                      {post.category && (
                        <p className="text-[11px] font-medium text-[#62616A] mb-1">
                          {post.category.name} · {post.readingTimeMinutes} min read
                        </p>
                      )}
                      <h3 className="font-display text-sm sm:text-[15px] font-semibold text-[#111111] leading-snug">
                        <Link href={`/blog/${post.slug}`} className="hover:underline">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-xs text-[#62616A] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-md bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] text-[#111111] text-[11px] font-medium px-3 py-1.5 transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                className="mt-10 flex items-center justify-center gap-3"
                aria-label="Blog pagination"
              >
                {hasPrevPage && (
                  <Link
                    href={buildPageHref(page - 1, activeCategorySlug)}
                    className="rounded-lg bg-white border border-[#E5E7EB] px-3.5 py-2 text-xs font-medium text-[#111111]"
                  >
                    Previous
                  </Link>
                )}
                <span className="text-xs text-[#62616A]">
                  Page {page} of {totalPages}
                </span>
                {hasNextPage && (
                  <Link
                    href={buildPageHref(page + 1, activeCategorySlug)}
                    className="rounded-lg bg-white border border-[#E5E7EB] px-3.5 py-2 text-xs font-medium text-[#111111]"
                  >
                    Next
                  </Link>
                )}
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  )
}
