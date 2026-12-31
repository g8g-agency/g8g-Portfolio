import React from 'react'
import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'
import { CONTACT_EMAIL } from '@/lib/siteConfig'

export function BlogBookingSection() {
  return (
    <section className="py-10 sm:py-16" aria-labelledby="blog-booking-heading">
      <div className="mx-auto w-[min(100%-32px,960px)] rounded-2xl bg-[#111111] p-6 sm:p-10 text-center">
        <span className="inline-block rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-medium text-white/80 mb-3">
          Discovery Brief
        </span>
        <h2
          id="blog-booking-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white"
        >
          Discuss Your Next Production
        </h2>

        <div className="mt-7 mx-auto max-w-[680px] rounded-xl bg-white p-6 sm:p-8 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#62616A]">G8G Media Studio</p>
            <h3 className="mt-1 font-display text-lg font-semibold text-[#111111]">
              Share your brief, goals &amp; format
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#62616A] leading-relaxed max-w-md">
              Looking for commercial video production, 3D Animation, AI-assisted visual creation, or ongoing Instagram &amp; LinkedIn growth? Send us your project brief directly.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] hover:underline"
            >
              <Mail size={13} aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#111111] hover:bg-[#262626] text-white text-xs font-medium px-5 py-3 transition-colors"
            >
              <span>Open Project Brief</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
