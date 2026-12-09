'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import type { BlogCategoryItem, BlogPostItem, PaginatedBlogPosts } from '@/lib/cms/blog'

interface BlogEditorialHubProps {
  paginated: PaginatedBlogPosts
  categories: BlogCategoryItem[]
  activeCategorySlug?: string
  searchQuery?: string
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'HR'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function BlogEditorialHub({
  paginated,
  categories,
  activeCategorySlug,
  searchQuery,
}: BlogEditorialHubProps) {
  const { posts, page, totalPages, hasPrevPage, hasNextPage } = paginated
  const showFeatured = page === 1 && posts.length > 0
  const featuredPost = showFeatured ? posts[0] : null
  const gridPosts = showFeatured ? posts.slice(1) : posts

  const buildUrl = (opts: { page?: number; category?: string; q?: string }) => {
    const params = new URLSearchParams()
    if (opts.category) params.set('category', opts.category)
    if (opts.q) params.set('q', opts.q)
    if (opts.page && opts.page > 1) params.set('page', String(opts.page))
    const qs = params.toString()
    return qs ? `/blog?${qs}` : '/blog'
  }

  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section
        className="relative pt-10 pb-10 sm:pt-12 sm:pb-12 overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(238, 130, 251, 0.2) 0%, rgba(255, 255, 255, 1) 75%)',
        }}
      >
        <div className="mx-auto w-[min(100%-32px,1040px)] text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E79]" aria-hidden="true" />
            <span>G8G Journal</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111111] leading-[1.08] max-w-3xl mx-auto">
            Ideas, Insights &amp; Trends in
            <br />
            Video, CGI &amp;{' '}
            <span className="gradient-text-pink-purple-cyan">Digital Content.</span>
          </h1>

          <p className="mt-4 text-xs sm:text-sm text-[#62616A] max-w-lg mx-auto leading-relaxed">
            Practical guides, creative insights and industry trends to help brands grow with video, CGI, AI and social media.
          </p>
        </div>
      </section>

      {/* 2. SEARCH + CATEGORY FILTER BAR */}
      <section className="pb-8 sm:pb-10">
        <div className="mx-auto w-[min(100%-32px,1120px)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <form action="/blog" method="get" className="relative w-full lg:max-w-[300px]">
            {activeCategorySlug && (
              <input type="hidden" name="category" value={activeCategorySlug} />
            )}
            <Search
              size={14}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E8D96]"
              aria-hidden="true"
            />
            <input
              type="search"
              name="q"
              defaultValue={searchQuery || ''}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="w-full rounded-full border border-[#E5E7EB] bg-white pl-9 pr-4 py-2 text-xs text-[#111111] placeholder:text-[#8E8D96] focus:outline-none focus:border-[#EE82FB]"
            />
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={buildUrl({ q: searchQuery })}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                !activeCategorySlug
                  ? 'bg-[#111111] text-white'
                  : 'bg-white border border-[#E5E7EB] text-[#4A4A52] hover:border-[#D1D5DB]'
              }`}
            >
              All
            </Link>
            {categories.map((cat) => {
              const active = activeCategorySlug === cat.slug
              return (
                <Link
                  key={cat.id}
                  href={buildUrl({ category: cat.slug, q: searchQuery })}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#4A4A52] hover:border-[#D1D5DB]'
                  }`}
                >
                  {cat.name}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED POST + 3x2 ARTICLE GRID (OR EMPTY STATE) */}
      <section className="pb-12 sm:pb-16" aria-label="Blog articles">
        <div className="mx-auto w-[min(100%-32px,1120px)] space-y-10">
          {posts.length === 0 ? (
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#FAFAFB] p-10 sm:p-14 text-center max-w-2xl mx-auto">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                Editorial Articles Coming Soon
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-[#62616A] leading-relaxed">
                {activeCategorySlug || searchQuery
                  ? 'No published articles match your current filter or search.'
                  : 'New production guides, CGI breakdowns, and social content strategies from G8G Media will appear here once published.'}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {(activeCategorySlug || searchQuery) && (
                  <Link
                    href="/blog"
                    className="inline-flex items-center justify-center rounded-full bg-white border border-[#E5E7EB] px-5 py-2 text-xs font-semibold text-[#111111]"
                  >
                    Reset Filters
                  </Link>
                )}
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2 text-xs font-semibold text-white"
                >
                  Explore Work
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Featured Split Card */}
              {featuredPost && (
                <article className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-[0_6px_28px_rgba(17,18,21,0.04)] grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center">
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      {featuredPost.category && (
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#62616A] mb-3">
                          {featuredPost.category.name}
                        </p>
                      )}
                      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111] leading-[1.15]">
                        <Link href={`/blog/${featuredPost.slug}`} className="hover:text-[#FF2E79] transition-colors">
                          {featuredPost.title}
                        </Link>
                      </h2>
                      <p className="mt-3 text-xs sm:text-sm text-[#62616A] leading-relaxed line-clamp-3">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        {featuredPost.authorAvatarPath ? (
                          <img
                            src={featuredPost.authorAvatarPath}
                            alt={featuredPost.authorName}
                            width={24}
                            height={24}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                        ) : (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#111111] text-white text-[10px] font-bold shrink-0">
                            {getInitials(featuredPost.authorName)}
                          </span>
                        )}
                        <span className="text-xs font-semibold text-[#111111]">
                          {featuredPost.authorName}
                        </span>
                        <span className="text-xs text-[#62616A]">
                          &middot; {featuredPost.readingTimeMinutes} min read
                        </span>
                      </div>

                      <Link
                        href={`/blog/${featuredPost.slug}`}
                        aria-label={`Read ${featuredPost.title}`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FCE7F6] hover:bg-[#FF2E79] text-[#111111] hover:text-white transition-colors"
                      >
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <Link href={`/blog/${featuredPost.slug}`} className="block">
                    <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#F3F4F6] border border-[#E9E6EB]">
                      {featuredPost.featuredImagePath ? (
                        <img
                          src={featuredPost.featuredImagePath}
                          alt={featuredPost.featuredImageAlt}
                          width={featuredPost.featuredImageWidth}
                          height={featuredPost.featuredImageHeight}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-[#62616A]">
                          G8G Media
                        </div>
                      )}
                    </div>
                  </Link>
                </article>
              )}

              {/* 3x2 Article Grid */}
              {gridPosts.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gridPosts.map((post: BlogPostItem) => (
                    <article
                      key={post.id}
                      className="group rounded-2xl border border-[#E5E7EB] hover:border-[#EE82FB]/60 bg-white p-4 transition-all hover:shadow-[0_10px_28px_rgba(17,18,21,0.05)] flex flex-col justify-between"
                    >
                      <div>
                        <Link href={`/blog/${post.slug}`} className="block">
                          <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#F3F4F6] border border-[#E9E6EB]">
                            {post.featuredImagePath ? (
                              <img
                                src={post.featuredImagePath}
                                alt={post.featuredImageAlt}
                                width={post.featuredImageWidth}
                                height={post.featuredImageHeight}
                                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs text-[#62616A]">
                                G8G Media
                              </div>
                            )}
                          </div>
                        </Link>

                        {post.category && (
                          <span className="mt-4 inline-block rounded-full bg-[#FCE7F6] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#9D174D]">
                            {post.category.name}
                          </span>
                        )}

                        <h3 className="mt-2.5 font-display text-base font-bold text-[#111111] leading-snug">
                          <Link href={`/blog/${post.slug}`} className="hover:text-[#FF2E79] transition-colors">
                            {post.title}
                          </Link>
                        </h3>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#F1F1F4] flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          {post.authorAvatarPath ? (
                            <img
                              src={post.authorAvatarPath}
                              alt={post.authorName}
                              width={20}
                              height={20}
                              className="w-5 h-5 rounded-full object-cover"
                            />
                          ) : (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#111111] text-white text-[9px] font-bold shrink-0">
                              {getInitials(post.authorName)}
                            </span>
                          )}
                          <span className="text-[11px] font-semibold text-[#111111]">
                            {post.authorName}
                          </span>
                          <span className="text-[11px] text-[#62616A]">
                            &middot; {post.readingTimeMinutes} min read
                          </span>
                        </div>

                        <Link
                          href={`/blog/${post.slug}`}
                          aria-label={`Read ${post.title}`}
                          className="text-[#62616A] group-hover:text-[#FF2E79] transition-colors"
                        >
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  className="pt-4 flex items-center justify-center gap-2"
                  aria-label="Blog pagination"
                >
                  {hasPrevPage && (
                    <Link
                      href={buildUrl({ page: page - 1, category: activeCategorySlug, q: searchQuery })}
                      aria-label="Previous page"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E5E7EB] text-[#62616A] hover:text-[#111111]"
                    >
                      <ChevronLeft size={14} />
                    </Link>
                  )}

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                    <Link
                      key={num}
                      href={buildUrl({ page: num, category: activeCategorySlug, q: searchQuery })}
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold transition-colors ${
                        num === page
                          ? 'bg-[#FF2E79] text-white'
                          : 'text-[#62616A] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      {num}
                    </Link>
                  ))}

                  {hasNextPage && (
                    <Link
                      href={buildUrl({ page: page + 1, category: activeCategorySlug, q: searchQuery })}
                      aria-label="Next page"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E5E7EB] text-[#62616A] hover:text-[#111111]"
                    >
                      <ChevronRight size={14} />
                    </Link>
                  )}
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      {/* 4. SERVICES & CASE STUDIES + EDITORIAL GOVERNANCE */}
      <section className="py-10 sm:py-12 border-t border-[#E9E6EB] bg-[#FAFAFA]" id="editorial-policy">
        <div className="mx-auto w-[min(100%-32px,1120px)] space-y-10">
          {/* Services & Case Studies Links */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#E9E6EB]">
            <div>
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF2E79]">
                From Ideas to Execution
              </p>
              <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
                Explore G8G Media Capabilities &amp; Case Studies
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/services/video-production"
                className="rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF2E79]/50 px-4 py-2 text-xs font-semibold text-[#111111] transition-colors"
              >
                Video, CGI &amp; Social Services
              </Link>
              <Link
                href="/work"
                className="rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF2E79]/50 px-4 py-2 text-xs font-semibold text-[#111111] transition-colors"
              >
                Selected Case Studies
              </Link>
              <Link
                href="/work/giordano"
                className="rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF2E79]/50 px-4 py-2 text-xs font-semibold text-[#111111] transition-colors"
              >
                Giordano Film
              </Link>
              <Link
                href="/work/welcome-hotel-by-itc"
                className="rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF2E79]/50 px-4 py-2 text-xs font-semibold text-[#111111] transition-colors"
              >
                Welcome Hotel by ITC
              </Link>
            </div>
          </div>

          {/* Governance: About G8G Journal, Editorial Policy, Corrections Policy */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white border border-[#E9E6EB] p-5">
              <h3 className="font-display text-sm font-bold text-[#111111]">About G8G Journal</h3>
              <p className="mt-2 text-xs text-[#62616A] leading-relaxed">
                G8G Journal is the editorial publication of G8G Media (a division of G8G Agency), sharing practical guides on commercial video, 3D CGI, AI-assisted production, and Instagram &amp; LinkedIn brand growth.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#E9E6EB] p-5">
              <h3 className="font-display text-sm font-bold text-[#111111]">Editorial Policy</h3>
              <p className="mt-2 text-xs text-[#62616A] leading-relaxed">
                Articles are written and reviewed by the G8G Media team with clear bylines and publication dates. We do not publish fabricated metrics or undisclosed paid placements; illustrative models are explicitly labelled.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#E9E6EB] p-5" id="corrections-policy">
              <h3 className="font-display text-sm font-bold text-[#111111]">Corrections Policy</h3>
              <p className="mt-2 text-xs text-[#62616A] leading-relaxed">
                When factual errors or outdated specifications are identified, articles are updated promptly with an updated modification date. Report corrections via{' '}
                <Link href="/contact" className="underline text-[#111111] hover:text-[#FF2E79]">
                  our contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA BANNER ("Have a Topic in Mind?") */}
      <section className="pb-12 sm:pb-16">
        <div className="mx-auto w-[min(100%-32px,1120px)]">
          <div
            className="rounded-3xl border border-[#EE82FB]/25 px-6 py-10 sm:py-12 text-center"
            style={{
              background:
                'linear-gradient(135deg, #FDF2FA 0%, #FCE6F6 50%, #F5DDFB 100%)',
            }}
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]">
              Have a Topic in Mind?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#4A4954] max-w-md mx-auto">
              Let us create the right video, CGI or digital content for your brand.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#262626] text-white text-xs font-semibold px-6 py-3 transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
