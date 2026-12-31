import React from 'react'
import Link from 'next/link'
import { CONTACT_EMAIL } from '@/lib/siteConfig'

export function BlogFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#F7F7F8] border-t border-[#E5E7EB]" role="contentinfo">
      <div className="mx-auto w-[min(100%-32px,1160px)] py-14 sm:py-16 flex flex-col items-center text-center gap-6">
        <Link href="/" className="inline-flex items-center gap-3" aria-label="G8G Media Home">
          <img
            src="/images/showcase/logo.png"
            alt="g8g MEDIA"
            className="h-9 sm:h-11 w-auto"
            width={180}
            height={44}
            loading="lazy"
          />
        </Link>

        <p className="text-xs text-[#62616A] max-w-md">
          G8G Media — Creative video production, 3D animation, AI-assisted visual creation, and digital brand growth for Instagram &amp; LinkedIn.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#62616A]" aria-label="Editorial footer navigation">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            Home
          </Link>
          <Link href="/work" className="hover:text-[#111111] transition-colors">
            Work
          </Link>
          <Link href="/services/video-production" className="hover:text-[#111111] transition-colors">
            Services
          </Link>
          <Link href="/blog" className="hover:text-[#111111] transition-colors">
            Blog
          </Link>
          <Link href="/about" className="hover:text-[#111111] transition-colors">
            About
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#111111] transition-colors">
            {CONTACT_EMAIL}
          </a>
        </nav>

        <p className="text-[11px] text-[#8E8D96]">
          &copy; {year} G8G Agency / G8G Media.
        </p>
      </div>
    </footer>
  )
}
