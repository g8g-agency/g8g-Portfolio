'use client'

import React, { useEffect, useState } from 'react'
import { ChevronDown, List } from 'lucide-react'
import type { TocHeading, TocSection } from '@/lib/cms/blogToc'

interface BlogTableOfContentsProps {
  headings: TocHeading[]
  sections: TocSection[]
  variant?: 'mobile' | 'desktop'
}

export function BlogTableOfContents({
  headings,
  sections,
  variant = 'desktop',
}: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (headings.length === 0) return

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0.1,
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0 || sections.length === 0) {
    return null
  }

  const handleLinkClick = (id: string) => {
    setActiveId(id)
    setMobileOpen(false)
  }

  const listMarkup = (
    <ol className="space-y-2 text-xs leading-relaxed">
      {sections.map((section) => {
        const isActive = activeId === section.id
        return (
          <li key={section.id} className="space-y-1.5">
            <a
              href={`#${section.id}`}
              onClick={() => handleLinkClick(section.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`block py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2E79] rounded-sm ${
                isActive
                  ? 'font-semibold text-[#FF2E79]'
                  : 'font-medium text-[#4A4A52] hover:text-[#111111]'
              }`}
            >
              {section.text}
            </a>

            {section.children.length > 0 && (
              <ol className="pl-3.5 border-l border-[#E9E6EB] space-y-1">
                {section.children.map((sub) => {
                  const subActive = activeId === sub.id
                  return (
                    <li key={sub.id}>
                      <a
                        href={`#${sub.id}`}
                        onClick={() => handleLinkClick(sub.id)}
                        aria-current={subActive ? 'location' : undefined}
                        className={`block py-0.5 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2E79] rounded-sm ${
                          subActive
                            ? 'font-semibold text-[#FF2E79]'
                            : 'text-[#62616A] hover:text-[#111111]'
                        }`}
                      >
                        {sub.text}
                      </a>
                    </li>
                  )
                })}
              </ol>
            )}
          </li>
        )
      })}
    </ol>
  )

  if (variant === 'mobile') {
    return (
      <nav
        aria-label="Table of contents"
        className="lg:hidden mt-7 rounded-2xl border border-[#E9E6EB] bg-[#FAFAFA] p-4"
      >
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="w-full flex items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2E79] rounded-sm"
        >
          <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">
            <List size={14} className="text-[#FF2E79]" aria-hidden="true" />
            <span>In This Article</span>
          </span>
          <ChevronDown
            size={15}
            className={`text-[#62616A] transition-transform duration-200 ${
              mobileOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && <div className="mt-3.5 pt-3 border-t border-[#E9E6EB]">{listMarkup}</div>}
      </nav>
    )
  }

  return (
    <aside className="hidden lg:block lg:sticky lg:top-28" aria-label="Table of contents sidebar">
      <nav
        aria-label="Table of contents"
        className="rounded-2xl border border-[#E9E6EB] bg-[#FAFAFA]/80 p-5"
      >
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF2E79] mb-3.5">
          In This Article
        </p>
        {listMarkup}
      </nav>
    </aside>
  )
}
