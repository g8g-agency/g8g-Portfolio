'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import type { BlogCategoryItem, BlogPostItem, PaginatedBlogPosts } from '@/lib/cms/blog'
import { BlurReveal } from '../motion/BlurReveal'
import { TextReveal } from '../motion/TextReveal'
import { MaskReveal } from '../motion/MaskReveal'
import { StaggerContainer, StaggerItem } from '../motion/StaggerContainer'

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
    <div className="bg-soft-white">
      {/* 1. HERO */}
      <section
        className="relative pt-12 pb-10 sm:pt-16 sm:pb-12 overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(241, 90, 10, 0.12) 0%, rgba(255, 247, 239, 1) 75%)',
        }}
      >
        <div className="mx-auto w-[min(100%-32px,1040px)] text-center">
          <BlurReveal y={14} blur={6}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-3.5 py-1 font-body text-label font-bold uppercase tracking-[0.16em] text-brand-burnt mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              G8G Journal
            </span>
          </BlurReveal>

          <TextReveal
            as="h1"
            segments={[
              { text: 'Ideas, Insights & Trends in Video, 3D animation &' },
              { text: 'Digital Content.', className: 'text-brand-orange' },
            ]}
            className="font-display text-display-xl font-bold tracking-[-0.02em] text-ink leading-[0.98] max-w-3xl mx-auto"
          />

          <BlurReveal delay={0.14} y={16} blur={6}>
            <p className="mt-4 font-body text-sm sm:text-base text-warm-grey max-w-lg mx-auto leading-relaxed">
              Practical guides, creative insights and industry trends to help brands grow with video, 3D animation, AI and social media.
            </p>
          </BlurReveal>
        </div>
      </section>

      {/* 2. SEARCH + CATEGORY FILTER BAR */}
      <section className="pb-8 sm:pb-10">
        <BlurReveal y={14} blur={6}>
          <div className="mx-auto w-[min(100%-32px,1120px)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <form action="/blog" method="get" className="relative w-full lg:max-w-[300px]">
              {activeCategorySlug && (
                <input type="hidden" name="category" value={activeCategorySlug} />
              )}
              <Search
                size={14}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-grey"
                aria-hidden="true"
              />
              <input
                type="search"
                name="q"
                defaultValue={searchQuery || ''}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full rounded-full border border-border-warm bg-white pl-9 pr-4 py-2 font-body text-xs text-ink placeholder:text-warm-grey focus:outline-none focus:border-brand-orange"
              />
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={buildUrl({ q: searchQuery })}
                className={`rounded-full px-4 py-1.5 font-body text-xs font-semibold transition-colors ${
                  !activeCategorySlug
                    ? 'bg-ink text-soft-white'
                    : 'bg-white border border-border-warm text-warm-grey hover:border-brand-orange/50 hover:text-ink'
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
                    className={`rounded-full px-4 py-1.5 font-body text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-ink text-soft-white'
                        : 'bg-white border border-border-warm text-warm-grey hover:border-brand-orange/50 hover:text-ink'
                    }`}
                  >
                    {cat.name}
                  </Link>
                )
              })}
            </div>
          </div>
        </BlurReveal>
      </section>

      {/* 3. FEATURED POST + 3x2 ARTICLE GRID (OR EMPTY STATE) */}
      <section className="pb-12 sm:pb-16" aria-label="Blog articles">
        <div className="mx-auto w-[min(100%-32px,1120px)] space-y-10">
          {posts.length === 0 ? (
            <BlurReveal y={20} blur={8}>
              <div className="rounded-3xl border border-border-warm bg-cream/60 p-10 sm:p-14 text-center max-w-2xl mx-auto shadow-card">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  Editorial Articles Coming Soon
                </h2>
                <p className="mt-2.5 font-body text-xs sm:text-sm text-warm-grey leading-relaxed">
                  {activeCategorySlug || searchQuery
                    ? 'No published articles match your current filter or search.'
                    : 'New production guides, 3D animation breakdowns, and social content strategies from G8G Media will appear here once published.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {(activeCategorySlug || searchQuery) && (
                    <Link
                      href="/blog"
                      className="inline-flex items-center justify-center rounded-full bg-white border border-border-warm px-5 py-2 font-body text-xs font-semibold text-ink hover:border-brand-orange/50"
                    >
                      Reset Filters
                    </Link>
                  )}
                  <Link
                    href="/#work"
                    className="inline-flex items-center justify-center rounded-full bg-ink px-5 py-2 font-body text-xs font-semibold text-soft-white hover:bg-[#2A201B]"
                  >
                    Explore Work
                  </Link>
                </div>
              </div>
            </BlurReveal>
          ) : (
            <>
              {/* Featured Split Card */}
              {featuredPost && (
                <BlurReveal y={24} blur={8}>
                  <article className="rounded-3xl border border-border-warm bg-white p-6 sm:p-8 shadow-card grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center">
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        {featuredPost.category && (
                          <p className="font-body text-[11px] font-bold uppercase tracking-wider text-brand-burnt mb-3">
                            {featuredPost.category.name}
                          </p>
                        )}
                        <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-ink leading-[1.04]">
                          <Link href={`/blog/${featuredPost.slug}`} className="hover:text-brand-orange transition-colors">
                            {featuredPost.title}
                          </Link>
                        </h2>
                        <p className="mt-3 font-body text-xs sm:text-sm text-warm-grey leading-relaxed line-clamp-3">
                          {featuredPost.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-border-warm/60 flex items-center justify-between gap-4">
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
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-ink text-soft-white text-[10px] font-bold shrink-0">
                              {getInitials(featuredPost.authorName)}
                            </span>
                          )}
                          <span className="font-body text-xs font-semibold text-ink">
                            {featuredPost.authorName}
                          </span>
                          <span className="font-body text-xs text-warm-grey">
                            &middot; {featuredPost.readingTimeMinutes} min read
                          </span>
                        </div>

                        <Link
                          href={`/blog/${featuredPost.slug}`}
                          aria-label={`Read ${featuredPost.title}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-cream hover:bg-brand-orange text-ink hover:text-white transition-colors"
                        >
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <Link href={`/blog/${featuredPost.slug}`} className="block">
                      <MaskReveal className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-cream border border-border-warm">
                        {featuredPost.featuredImagePath ? (
                          <img
                            src={featuredPost.featuredImagePath}
                            alt={featuredPost.featuredImageAlt}
                            width={featuredPost.featuredImageWidth}
                            height={featuredPost.featuredImageHeight}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-body text-xs text-warm-grey">
                            G8G Media
                          </div>
                        )}
                      </MaskReveal>
                    </Link>
                  </article>
                </BlurReveal>
              )}

              {/* 3x2 Article Grid */}
              {gridPosts.length > 0 && (
                <StaggerContainer
                  staggerSec={0.08}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {gridPosts.map((post: BlogPostItem) => (
                    <StaggerItem key={post.id} y={24} blur={8} className="flex">
                      <article className="group w-full rounded-2xl border border-border-warm hover:border-brand-orange/50 bg-white p-4 transition-all hover:shadow-card-hover flex flex-col justify-between">
                        <div>
                          <Link href={`/blog/${post.slug}`} className="block">
                            <MaskReveal className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-cream border border-border-warm">
                              {post.featuredImagePath ? (
                                <img
                                  src={post.featuredImagePath}
                                  alt={post.featuredImageAlt}
                                  width={post.featuredImageWidth}
                                  height={post.featuredImageHeight}
                                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                  loading="lazy"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center font-body text-xs text-warm-grey">
                                  G8G Media
                                </div>
                              )}
                            </MaskReveal>
                          </Link>

                          {post.category && (
                            <span className="mt-4 inline-block rounded-full bg-cream px-2.5 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-brand-burnt">
                              {post.category.name}
                            </span>
                          )}

                          <h3 className="mt-2.5 font-display text-xl font-bold text-ink leading-snug">
                            <Link href={`/blog/${post.slug}`} className="hover:text-brand-orange transition-colors">
                              {post.title}
                            </Link>
                          </h3>
                        </div>

                        <div className="mt-5 pt-3 border-t border-border-warm/60 flex items-center justify-between gap-3">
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
                              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-ink text-soft-white text-[9px] font-bold shrink-0">
                                {getInitials(post.authorName)}
                              </span>
                            )}
                            <span className="font-body text-[11px] font-semibold text-ink">
                              {post.authorName}
                            </span>
                            <span className="font-body text-[11px] text-warm-grey">
                              &middot; {post.readingTimeMinutes} min read
                            </span>
                          </div>

                          <Link
                            href={`/blog/${post.slug}`}
                            aria-label={`Read ${post.title}`}
                            className="text-warm-grey group-hover:text-brand-orange transition-colors"
                          >
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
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
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border-warm text-warm-grey hover:text-ink"
                    >
                      <ChevronLeft size={14} />
                    </Link>
                  )}

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                    <Link
                      key={num}
                      href={buildUrl({ page: num, category: activeCategorySlug, q: searchQuery })}
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-body text-xs font-semibold transition-colors ${
                        num === page
                          ? 'bg-brand-orange text-white'
                          : 'text-warm-grey hover:bg-cream'
                      }`}
                    >
                      {num}
                    </Link>
                  ))}

                  {hasNextPage && (
                    <Link
                      href={buildUrl({ page: page + 1, category: activeCategorySlug, q: searchQuery })}
                      aria-label="Next page"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border-warm text-warm-grey hover:text-ink"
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
      <section className="py-10 sm:py-12 border-t border-border-warm bg-cream/45" id="editorial-policy">
        <div className="mx-auto w-[min(100%-32px,1120px)] space-y-10">
          {/* Services & Case Studies Links */}
          <BlurReveal y={18} blur={6}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-border-warm">
              <div>
                <p className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-brand-orange">
                  From Ideas to Execution
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink">
                  Explore G8G Media Capabilities &amp; Case Studies
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/#services"
                  className="rounded-full bg-white border border-border-warm hover:border-brand-orange/50 px-4 py-2 font-body text-xs font-semibold text-ink transition-colors"
                >
                  Video, 3D animation &amp; Social Services
                </Link>
                <Link
                  href="/#work"
                  className="rounded-full bg-white border border-border-warm hover:border-brand-orange/50 px-4 py-2 font-body text-xs font-semibold text-ink transition-colors"
                >
                  Selected Case Studies
                </Link>
                <Link
                  href="/work/giordano"
                  className="rounded-full bg-white border border-border-warm hover:border-brand-orange/50 px-4 py-2 font-body text-xs font-semibold text-ink transition-colors"
                >
                  Giordano Film
                </Link>
                <Link
                  href="/work/welcome-hotel-by-itc"
                  className="rounded-full bg-white border border-border-warm hover:border-brand-orange/50 px-4 py-2 font-body text-xs font-semibold text-ink transition-colors"
                >
                  Welcome Hotel by ITC
                </Link>
              </div>
            </div>
          </BlurReveal>

          {/* Governance: About G8G Journal, Editorial Policy, Corrections Policy */}
          <StaggerContainer staggerSec={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem y={18} blur={6}>
              <div className="rounded-2xl bg-white border border-border-warm p-5 shadow-card h-full">
                <h3 className="font-display text-lg font-bold text-ink">About G8G Journal</h3>
                <p className="mt-2 font-body text-xs text-warm-grey leading-relaxed">
                  G8G Journal is the editorial publication of G8G Media (a division of G8G Agency), sharing practical guides on commercial video, 3D Animation, AI-assisted production, and Instagram &amp; LinkedIn brand growth.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem y={18} blur={6}>
              <div className="rounded-2xl bg-white border border-border-warm p-5 shadow-card h-full">
                <h3 className="font-display text-lg font-bold text-ink">Editorial Policy</h3>
                <p className="mt-2 font-body text-xs text-warm-grey leading-relaxed">
                  Articles are written and reviewed by the G8G Media team with clear bylines and publication dates. We do not publish fabricated metrics or undisclosed paid placements; illustrative models are explicitly labelled.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem y={18} blur={6}>
              <div className="rounded-2xl bg-white border border-border-warm p-5 shadow-card h-full" id="corrections-policy">
                <h3 className="font-display text-lg font-bold text-ink">Corrections Policy</h3>
                <p className="mt-2 font-body text-xs text-warm-grey leading-relaxed">
                  When factual errors or outdated specifications are identified, articles are updated promptly with an updated modification date. Report corrections via{' '}
                  <Link href="/contact" className="underline text-ink hover:text-brand-orange">
                    our contact page
                  </Link>
                  .
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 5. BOTTOM CTA BANNER ("Have a Topic in Mind?") */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto w-[min(100%-32px,1120px)]">
          <BlurReveal y={22} blur={8}>
            <div className="rounded-3xl border border-brand-burnt/20 bg-brand-hero px-6 py-10 sm:py-12 text-center shadow-card">
              <TextReveal
                as="h2"
                segments={[{ text: 'Have a Topic in Mind?' }]}
                className="font-display text-display-xl font-bold tracking-[-0.02em] text-soft-white"
              />
              <BlurReveal delay={0.12} y={14} blur={6}>
                <p className="mt-2 font-body text-xs sm:text-sm text-cream/90 max-w-md mx-auto">
                  Let us create the right video, 3D animation or digital content for your brand.
                </p>
              </BlurReveal>
              <BlurReveal delay={0.18} y={12} blur={6} className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-[#2A201B] text-soft-white font-body text-xs sm:text-sm font-semibold px-6 py-3 transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </BlurReveal>
            </div>
          </BlurReveal>
        </div>
      </section>
    </div>
  )
}
