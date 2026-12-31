import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { BlogPostItem } from '@/lib/cms/blog'

interface BlogRelatedPostsProps {
  posts: BlogPostItem[]
}

export function BlogRelatedPosts({ posts }: BlogRelatedPostsProps) {
  return (
    <section className="mt-14 pt-10 border-t border-[#E5E7EB]" aria-label="Continue exploring">
      {posts.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-lg font-semibold text-[#111111] mb-4">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {posts.slice(0, 2).map((item) => (
              <Link
                key={item.id}
                href={`/blog/${item.slug}`}
                className="rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] hover:border-[#D1D5DB] p-4 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] text-[#62616A] mb-1">
                    {item.readingTimeMinutes} min read
                  </p>
                  <h3 className="font-display text-sm font-semibold text-[#111111]">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#111111]">
                  <span>Read Article</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-xl bg-[#F7F7F8] border border-[#E5E7EB] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-semibold text-[#111111]">
            Ready to build with G8G Media?
          </h2>
          <p className="mt-1 text-xs text-[#62616A]">
            Explore our video production, 3D animation, AI visuals, and social growth capabilities.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href="/services/video-production"
            className="rounded-lg bg-white border border-[#E5E7EB] px-3.5 py-2 text-xs font-medium text-[#111111]"
          >
            Services
          </Link>
          <Link
            href="/contact"
            className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-medium text-white"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </section>
  )
}
