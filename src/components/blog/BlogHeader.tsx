'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const blogNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services/video-production' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
]

export function BlogHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E9E6EB]">
      <div className="mx-auto w-[min(100%-32px,1160px)] h-16 flex items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center shrink-0" aria-label="G8G Media Home">
          <img
            src="/images/showcase/logo.png"
            alt="g8g MEDIA"
            className="h-7 w-auto"
            width={119}
            height={28}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Blog navigation">
          {blogNavLinks.map((item) => {
            const active =
              item.href === '/blog'
                ? pathname.startsWith('/blog')
                : pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium transition-colors ${
                  active ? 'text-[#111111]' : 'text-[#62616A] hover:text-[#111111]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#111111] hover:bg-[#262626] text-white text-xs font-medium px-4 py-2 transition-colors"
          >
            Start a Project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E7EB] text-[#111111]"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E9E6EB] bg-white px-4 py-4 space-y-2">
          {blogNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-[#111111]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#111111] text-white text-xs font-medium px-4 py-2.5"
          >
            Start a Project
          </Link>
        </div>
      )}
    </header>
  )
}
