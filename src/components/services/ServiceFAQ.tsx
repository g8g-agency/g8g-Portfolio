'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Plus, Minus } from 'lucide-react'
import { PageContainer } from '../layout/PageContainer'
import { serviceFAQs } from '../../data/mediaServices'
import { Reveal } from '../motion/Reveal'

export function ServiceFAQ() {
  const [openId, setOpenId] = useState<string | null>(serviceFAQs[0].id)
  const reduced = useReducedMotion()

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="faq"
      className="py-14 md:py-20 bg-white relative"
      aria-labelledby="faq-heading"
    >
      <PageContainer>
        <div className="max-w-6xl mx-auto">
          {/* Centered Section Introduction */}
          <Reveal>
            <div className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2.5">
                Service Questions &amp; Answers
              </p>
              <h2
                id="faq-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight"
              >
                Creative &amp; growth{' '}
                <span className="text-accent">questions answered.</span>
              </h2>
              <p className="mt-3 font-body text-sm sm:text-base text-text-muted leading-relaxed">
                Clear answers regarding social media management, creative content, video and 3D animation workflows, and brand strategy.
              </p>
            </div>
          </Reveal>

          {/* Centered Accordion List */}
          <div className="max-w-3xl mx-auto flex flex-col divide-y divide-border-subtle border-y border-border-subtle">
            {serviceFAQs.map((item) => {
              const isOpen = openId === item.id
              const contentId = `faq-content-${item.id}`
              const buttonId = `faq-btn-${item.id}`

              return (
                <div key={item.id} className="py-5">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-left flex items-center justify-between gap-4 py-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-text-primary group-hover:text-accent transition-colors duration-200">
                      {item.question}
                    </span>

                    <span className="h-8 w-8 rounded-full bg-bg-subtle border border-border-subtle flex items-center justify-center text-text-muted group-hover:border-accent group-hover:text-accent transition-colors shrink-0">
                      {isOpen ? (
                        <Minus size={15} aria-hidden="true" />
                      ) : (
                        <Plus size={15} aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={contentId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduced ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reduced ? { opacity: 0, height: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 font-body text-sm sm:text-base text-text-muted leading-relaxed pr-10 pb-1">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          <div className="max-w-3xl mx-auto mt-8 text-center">
            <p className="font-body text-sm text-text-muted">
              Have unique timeline requirements or bespoke campaign goals?{' '}
              <Link
                href="/contact"
                className="font-display font-semibold text-accent hover:text-accent-hover underline underline-offset-4 transition-colors"
              >
                Contact Our Team &rarr;
              </Link>
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
