'use client'

import React from 'react'
import Link from 'next/link'
import { PageContainer } from './PageContainer'
import { Mail } from 'lucide-react'
import { CONTACT_EMAIL } from '@/lib/siteConfig'

const footerNav = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services/video-production' },
  { label: 'Studio', to: '/#studio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/**
 * Footer – Clean editorial light footer rendered across all public pages.
 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="bg-white border-t border-border-subtle mt-12"
      role="contentinfo"
    >
      <PageContainer>
        {/* Top row */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 md:gap-20">
          {/* Brand block */}
          <div className="max-w-md">
            <Link href="/" className="inline-block mb-4">
              <img
                src="/images/showcase/logo.png"
                alt="g8g MEDIA"
                className="h-8 w-auto"
                width={137}
                height={32}
                loading="lazy"
              />
            </Link>
            <p className="font-display text-sm font-medium text-text-muted leading-relaxed mb-3">
              G8G Media is the creative media, video production, and digital brand growth division of{' '}
              <span className="text-text-primary font-bold">G8G Agency</span>.
            </p>
            <p className="text-sm text-text-muted leading-relaxed font-mono text-xs">
              Turning Great Ideas into Great Products.
            </p>
          </div>

          {/* Nav + Connect */}
          <div className="flex flex-col sm:flex-row gap-12 sm:gap-20">
            {/* Navigation */}
            <nav aria-label="Footer navigation">
              <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-text-muted mb-4">
                Explore
              </p>
              <ul className="flex flex-col gap-2.5" role="list">
                {footerNav.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.to}
                      className="font-display text-sm font-medium text-text-muted hover:text-accent transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Connect */}
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-text-muted mb-4">
                Connect
              </p>
              <ul className="flex flex-col gap-2.5" role="list">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    aria-label="Email G8G Media"
                    className="inline-flex items-center gap-2 font-display text-sm font-medium text-text-muted hover:text-accent transition-colors duration-200"
                  >
                    <Mail size={14} aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-display text-sm font-medium text-text-muted hover:text-accent transition-colors duration-200"
                  >
                    <span>Project Inquiry Form &rarr;</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="py-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>
            &copy; {year} G8G Agency / G8G Media. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <span className="font-mono text-[11px] text-text-muted uppercase">
              VIDEO PRODUCTION · CGI &amp; AI VISUALS · CONTENT STRATEGY · SOCIAL GROWTH
            </span>
            <span className="h-1 w-1 rounded-full bg-border-subtle" />
            <Link
              href="/contact"
              className="text-text-primary hover:text-accent font-semibold transition-colors duration-200"
            >
              Start a Project &rarr;
            </Link>
          </div>
        </div>
      </PageContainer>
    </footer>
  )
}
