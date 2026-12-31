'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus, Minus } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'
import { BlurReveal } from '../motion/BlurReveal'
import { TextReveal } from '../motion/TextReveal'
import { StaggerContainer, StaggerItem } from '../motion/StaggerContainer'
import { HOMEPAGE_FAQS, FaqItem } from '@/data/homepageFaqs'

export type { FaqItem }

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section className="py-16 sm:py-24 bg-soft-white relative overflow-hidden" aria-labelledby="faq-heading">
      <PageContainer>
        <div className="max-w-3xl mx-auto">
          {/* Eyebrow */}
          <BlurReveal y={14} blur={6} className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-3.5 py-1 font-body text-label font-bold uppercase tracking-[0.16em] text-brand-burnt">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              FAQ &amp; Collaboration
            </span>
          </BlurReveal>

          {/* Heading */}
          <TextReveal
            id="faq-heading"
            as="h2"
            segments={[
              { text: 'Frequently Asked' },
              { text: 'Questions', className: 'text-brand-orange' },
            ]}
            className="font-display text-display-xl font-bold text-ink text-center tracking-[-0.02em] leading-[0.98] mb-3.5"
          />

          <BlurReveal delay={0.14} y={16} blur={6}>
            <p className="font-body text-warm-grey text-center text-sm sm:text-base max-w-lg mx-auto mb-10 leading-relaxed">
              Clear answers about G8G Media&apos;s video production, 3D animation and AI visuals, and social growth services.
            </p>
          </BlurReveal>

          {/* Accordion List */}
          <StaggerContainer staggerSec={0.06} className="space-y-3">
            {HOMEPAGE_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              const questionId = `faq-question-${idx}`
              const answerId = `faq-answer-${idx}`

              return (
                <StaggerItem
                  key={idx}
                  y={18}
                  blur={6}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-brand-orange/45 bg-cream/65 shadow-card'
                      : 'border-border-warm bg-white hover:border-brand-orange/35'
                  }`}
                >
                  <button
                    id={questionId}
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  >
                    <span className="font-body text-base sm:text-[17px] font-bold text-ink pr-2 leading-snug">
                      {item.question}
                    </span>
                    <span
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-brand-orange text-white'
                          : 'bg-cream text-ink hover:bg-brand-orange/15'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={answerId}
                        role="region"
                        aria-labelledby={questionId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-2 font-body text-sm sm:text-[15px] text-warm-grey leading-relaxed border-t border-border-warm/60">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </PageContainer>
    </section>
  )
}
