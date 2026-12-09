import React from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import type { BlogPostItem } from '@/lib/cms/blog'

interface BlogArticleHeaderProps {
  post: BlogPostItem
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'HR'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function BlogArticleHeader({ post }: BlogArticleHeaderProps) {
  const initials = getInitials(post.authorName)
  const formatDate = (iso?: string) =>
    iso
      ? new Date(iso).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      : null

  const formattedPublished = formatDate(post.publishedAt)
  const formattedUpdated =
    post.updatedAt &&
    post.publishedAt &&
    new Date(post.updatedAt).toDateString() !== new Date(post.publishedAt).toDateString()
      ? formatDate(post.updatedAt)
      : null

  return (
    <header className="pt-8 sm:pt-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 rounded-md bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] px-2.5 py-1 text-[11px] font-medium text-[#62616A] hover:text-[#111111] transition-colors"
        >
          <ChevronLeft size={13} aria-hidden="true" />
          <span>Back to G8G Journal</span>
        </Link>

        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF2E79]">
          G8G Journal
        </span>
      </div>

      <h1 className="mt-6 font-display text-[30px] sm:text-[40px] font-semibold tracking-[-0.025em] leading-[1.14] text-[#111111]">
        {post.title}
      </h1>

      <div className="mt-5 flex flex-col gap-2">
        <p className="text-xs text-[#62616A]">
          {post.readingTimeMinutes} min read
          {formattedPublished ? ` · Published ${formattedPublished}` : ''}
          {formattedUpdated ? ` · Updated ${formattedUpdated}` : ''}
          {post.category ? ` · ${post.category.name}` : ''}
        </p>

        <div className="flex items-center gap-2">
          {post.authorAvatarPath ? (
            <img
              src={post.authorAvatarPath}
              alt={post.authorName}
              width={24}
              height={24}
              className="w-6 h-6 rounded-full object-cover border border-[#E5E7EB]"
            />
          ) : (
            <span
              className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#111111] text-white text-[10px] font-semibold tracking-tight shrink-0"
              aria-hidden="true"
            >
              {initials}
            </span>
          )}
          <span className="text-xs font-medium text-[#111111]">{post.authorName}</span>
          {post.authorRole && (
            <span className="text-xs text-[#62616A]">· {post.authorRole}</span>
          )}
        </div>
      </div>

      {post.featuredImagePath && (
        <div className="mt-6 aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#F3F4F6] border border-[#E9E6EB]">
          <img
            src={post.featuredImagePath}
            alt={post.featuredImageAlt}
            width={post.featuredImageWidth}
            height={post.featuredImageHeight}
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </header>
  )
}
