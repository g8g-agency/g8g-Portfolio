import React from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'

const SCOPE_CARDS = [
  {
    title: 'Video Production & Filmmaking',
    description:
      'Commercials, brand films, and product videos built for clarity, retention, and visual craft.',
    scopeLabel: 'Production Deliverable',
    bullets: [
      'Creative direction & script development',
      'Commercial shoots & editing',
      'Color grading, sound & multi-format exports',
    ],
  },
  {
    title: '3D animation, 3D Animation & AI Visuals',
    description:
      'Photorealistic 3D Animation, motion design, and AI-assisted visual creation for modern campaigns.',
    scopeLabel: 'Visual Craft',
    bullets: [
      '3D product visualization & motion graphics',
      'AI-assisted concepting & visual production',
      'Launch teasers & campaign cutdowns',
    ],
  },
  {
    title: 'Content Strategy & Brand Growth',
    description:
      'Ongoing content planning and social media management built for Instagram and LinkedIn.',
    scopeLabel: 'Ongoing Partnership',
    bullets: [
      'Digital content strategy & editorial calendars',
      'Instagram Reels & short-form video systems',
      'LinkedIn executive & brand storytelling',
    ],
  },
]

export function BlogScopeSection() {
  return (
    <section className="py-12 sm:py-16" aria-labelledby="blog-scope-heading">
      <div className="mx-auto w-[min(100%-32px,1040px)]">
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-block rounded-full bg-white border border-[#E5E7EB] px-3 py-1 text-[11px] font-medium text-[#62616A] mb-3">
            Capabilities
          </span>
          <h2
            id="blog-scope-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]"
          >
            Pick Your Scope
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SCOPE_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-white border border-[#E5E7EB] p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-[#111111]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs text-[#62616A] leading-relaxed">
                  {card.description}
                </p>

                <p className="mt-5 font-display text-lg font-bold text-[#111111]">
                  {card.scopeLabel}
                </p>

                <ul className="mt-4 space-y-2.5 border-t border-[#F1F1F4] pt-4" role="list">
                  {card.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs text-[#62616A]">
                      <Check size={14} className="text-[#111111] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[#111111] hover:bg-[#262626] text-white text-xs font-medium px-4 py-2.5 transition-colors"
                >
                  Start a Project
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
