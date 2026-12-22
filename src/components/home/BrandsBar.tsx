'use client'

import React from 'react'
import { motion } from 'motion/react'
import { PageContainer } from '../layout/PageContainer'
import { BlurReveal } from '../motion/BlurReveal'
import { TextReveal } from '../motion/TextReveal'

const ribbonLogos = [
  {
    name: 'Giordano',
    src: '/images/logos/giordano.png',
    invertOnLight: true,
  },
  {
    name: 'Welcome Hotel by ITC',
    src: '/images/logos/welcome-hotel-itc.png',
    invertOnLight: false,
  },
  {
    name: 'The Shawarma Factory',
    src: '/images/logos/the-shawarma-factory.png',
    invertOnLight: false,
  },
  {
    name: 'Make Your Trip',
    src: '/images/logos/make-your-trip.png',
    invertOnLight: false,
  },
  {
    name: 'Billionaire Rubaab',
    src: '/images/logos/billionaire-rubaab.png',
    invertOnLight: false,
  },
  {
    name: 'MyNaksh',
    src: '/images/logos/mynaksh.png',
    invertOnLight: false,
  },
  {
    name: 'Project Set',
    src: '/images/logos/projectset.png',
    invertOnLight: false,
  },
]

/**
 * BrandsBar – Clean hairline-bordered continuous floating logo ribbon.
 */
export function BrandsBar() {
  return (
    <section
      className="py-14 sm:py-20 bg-soft-white relative overflow-hidden"
      aria-labelledby="brands-heading"
    >
      <PageContainer>
        <div className="flex flex-col items-center">
          <BlurReveal y={14} blur={6}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-3.5 py-1 font-body text-label font-bold uppercase tracking-[0.16em] text-brand-burnt mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              Trusted By Brands
            </span>
          </BlurReveal>

          <TextReveal
            id="brands-heading"
            as="h3"
            segments={[
              { text: 'Trusted By' },
              { text: 'Brands', className: 'text-brand-orange' },
            ]}
            className="font-display text-display-xl font-bold text-ink text-center tracking-[-0.02em] leading-[0.98] mb-3 max-w-2xl"
          />

          <BlurReveal delay={0.12} y={16} blur={6}>
            <p className="font-body text-sm sm:text-base text-warm-grey max-w-md text-center mb-6 leading-relaxed">
              Across hospitality, luxury real estate, F&amp;B, travel, fashion, and digital products.
            </p>
          </BlurReveal>

          {/* Brand orange accent bar */}
          <BlurReveal delay={0.18} y={10} blur={4}>
            <div
              className="w-12 h-[3px] rounded-full bg-brand-accent mb-10 sm:mb-12"
              aria-hidden="true"
            />
          </BlurReveal>

          {/* Clean Hairline-Bordered Continuous Motion Logo Ribbon */}
          <BlurReveal delay={0.22} y={18} blur={6} className="w-full relative overflow-hidden border-y border-border-warm bg-white/80 py-6 sm:py-7">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-soft-white via-soft-white/85 to-transparent z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-soft-white via-soft-white/85 to-transparent z-10"
              aria-hidden="true"
            />

            <motion.div
              className="flex w-max items-center"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
            >
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  className="flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16 shrink-0"
                  aria-hidden={dupIdx > 0}
                >
                  {ribbonLogos.map((logo) => (
                    <div
                      key={`${dupIdx}-${logo.name}`}
                      className="flex items-center justify-center h-12 sm:h-14 px-2 shrink-0 opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200"
                    >
                      <img
                        src={logo.src}
                        alt={dupIdx === 0 ? logo.name : ''}
                        className={`h-9 sm:h-11 w-auto max-w-[155px] object-contain ${
                          logo.invertOnLight ? 'brightness-0' : ''
                        }`}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </BlurReveal>
        </div>
      </PageContainer>
    </section>
  )
}
