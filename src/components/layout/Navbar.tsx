'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Plus } from 'lucide-react'

const navLinks = [
  { label: 'Work', to: '/#work' },
  { label: 'Services', to: '/#services' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/#about' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const [navVisible, setNavVisible] = useState(true)

  useEffect(() => {
    if (pathname !== '/') {
      setNavVisible(true)
      return
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const seen = sessionStorage.getItem('g8g_intro_seen') === '1'
    if (reduced || seen) {
      setNavVisible(true)
      return
    }
    setNavVisible(false)
    const onPhase = (e: Event) => {
      const phase = (e as CustomEvent<string>).detail
      if (phase === 'reveal' || phase === 'done') {
        setNavVisible(true)
      }
    }
    window.addEventListener('g8g-hero-phase', onPhase)
    const safety = window.setTimeout(() => setNavVisible(true), 2600)
    return () => {
      window.removeEventListener('g8g-hero-phase', onPhase)
      window.clearTimeout(safety)
    }
  }, [pathname])

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isPast = window.scrollY > 12
          setScrolled((prev) => (prev !== isPast ? isPast : prev))
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={`fixed top-3 sm:top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          navVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
        }`}
        role="banner"
      >
        <div
          className={`pointer-events-auto w-[min(100%,1340px)] rounded-full border transition-all duration-200 px-5 sm:px-8 ${
            scrolled
              ? 'bg-soft-white/95 backdrop-blur-md border-border-warm py-2 shadow-[0_12px_32px_rgba(23,20,17,0.10)]'
              : 'bg-cream/95 backdrop-blur-md border-border-warm/90 py-2.5 shadow-[0_8px_24px_rgba(23,20,17,0.07)]'
          }`}
        >
          <nav
            className="flex items-center justify-between h-10 sm:h-11"
            aria-label="Main navigation"
          >
            {/* Left: G8G Media Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A00] rounded-md shrink-0"
              aria-label="G8G Media – Home"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src="/images/showcase/logo.png"
                alt="G8G Media"
                className="h-6 sm:h-7 w-auto object-contain"
                width={130}
                height={28}
              />
            </Link>

            {/* Center: Horizontal Navigation Links */}
            <div className="hidden md:flex items-center gap-7 lg:gap-10">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.to ||
                  (link.to !== '/' && pathname?.startsWith(link.to))

                return (
                  <Link
                    key={link.label}
                    href={link.to}
                    className={`font-body text-nav tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm px-1.5 py-1 ${
                      isActive
                        ? 'text-ink font-bold underline decoration-brand-orange decoration-2 underline-offset-4'
                        : 'text-warm-grey hover:text-ink font-semibold'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* Right: Dark Rounded CTA with Contrasting Plus Square */}
            <div className="hidden md:flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-xl bg-ink hover:bg-[#2A201B] text-white font-body text-xs sm:text-[13px] font-semibold pl-4 pr-2 py-2 transition-colors duration-200 shadow-sm group"
              >
                <span>Start a Project</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2E231D] text-cream border border-white/10 transition-transform duration-200 group-hover:scale-105">
                  <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-[#17120F] hover:bg-[#17120F]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A00]"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-dialog"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-[#17120F]/35 backdrop-blur-xs"
          />

          <div
            id="mobile-nav-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="relative mx-3 mt-20 rounded-2xl bg-cream border border-border-warm p-6 flex flex-col justify-between shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.to ||
                  (link.to !== '/' && pathname?.startsWith(link.to))

                return (
                  <Link
                    key={link.label}
                    href={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={`font-body text-lg py-3 border-b border-border-warm ${
                      isActive
                        ? 'text-brand-orange font-bold'
                        : 'text-ink hover:text-brand-orange font-semibold'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            <div className="pt-5 flex flex-col gap-3">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-between rounded-xl bg-ink text-white font-body text-sm font-semibold pl-4 pr-2.5 py-2.5 shadow-sm hover:bg-[#2A201B]"
              >
                <span>Start a Project</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2E231D] text-cream border border-white/10">
                  <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </Link>
              <p className="text-[11px] text-warm-grey text-center font-body">
                G8G Media · Creative Media &amp; Digital Brand Growth
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
