'use client'

import React from 'react'
import Link from 'next/link'
import { PageContainer } from './PageContainer'
import { FileText, Mail } from 'lucide-react'
import { CONTACT_EMAIL } from '@/lib/siteConfig'

const footerNav = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services/video-production' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/**
 * Footer – Pastel pink-lavender editorial card footer matching the G8G Media navbar & theme.
 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-white py-10 sm:py-14" role="contentinfo">
      <PageContainer>
        <div
          className="relative overflow-hidden rounded-[28px] border border-[#EE82FB]/25 px-6 sm:px-10 lg:px-14 pt-10 sm:pt-12 pb-8 shadow-[0_12px_40px_rgba(238,130,251,0.12)]"
          style={{
            background:
              'linear-gradient(135deg, #FDF2FA 0%, #FCE6F6 45%, #F8DBFA 100%)',
          }}
        >
          {/* Soft ambient corner blobs */}
          <div
            className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#FF8AE2]/25 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#EE82FB]/20 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.45fr_1fr_1.15fr] gap-10 lg:gap-12 pb-10">
            {/* Left: Brand block */}
            <div className="max-w-sm">
              <Link href="/" className="inline-block mb-4">
                <img
                  src="/images/showcase/logo.png"
                  alt="g8g MEDIA"
                  className="h-9 w-auto"
                  width={154}
                  height={36}
                  loading="lazy"
                />
              </Link>
              <p className="font-body text-sm text-text-muted leading-relaxed">
                G8G Media is a creative media and digital brand growth company helping brands build,
                manage, and grow their online presence — part of{' '}
                <span className="text-text-primary font-semibold">G8G Agency</span>.
              </p>
            </div>

            {/* Middle: Explore */}
            <nav aria-label="Footer navigation">
              <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#111111]">
                Explore
              </p>
              <div className="mt-1.5 mb-4 h-[2px] w-6 rounded-full bg-[#FF2E79]" aria-hidden="true" />
              <ul className="flex flex-col gap-3" role="list">
                {footerNav.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.to}
                      className="group flex items-center justify-between max-w-[200px] font-body text-sm font-medium text-text-primary/85 hover:text-accent transition-colors duration-200"
                    >
                      <span>{link.label}</span>
                      <span
                        className="text-text-muted group-hover:text-accent transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right: Connect */}
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#111111]">
                Connect
              </p>
              <div className="mt-1.5 mb-4 h-[2px] w-6 rounded-full bg-[#FF2E79]" aria-hidden="true" />
              <div className="flex flex-col gap-3 max-w-[280px]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  aria-label="Email G8G Media"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white/80 hover:bg-white border border-white/80 px-4 py-2.5 font-body text-xs sm:text-sm font-medium text-text-primary shadow-sm transition-colors"
                >
                  <Mail size={14} className="text-text-muted shrink-0" aria-hidden="true" />
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white/80 hover:bg-white border border-white/80 px-4 py-2.5 font-body text-xs sm:text-sm font-medium text-text-primary shadow-sm transition-colors"
                >
                  <FileText size={14} className="text-text-muted shrink-0" aria-hidden="true" />
                  <span>Project Inquiry Form &rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="relative z-10 pt-6 border-t border-[#111111]/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-muted">
            <p>&copy; {year} G8G Agency / G8G Media. All rights reserved.</p>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] font-medium uppercase tracking-wider text-text-muted">
              <span>Social Media Management</span>
              <span aria-hidden="true">&middot;</span>
              <span>Content Creation</span>
              <span aria-hidden="true">&middot;</span>
              <span>Video &amp; CGI</span>
              <span aria-hidden="true">&middot;</span>
              <span>Brand Strategy</span>
            </div>
          </div>
        </div>
      </PageContainer>
    </footer>
  )
}
