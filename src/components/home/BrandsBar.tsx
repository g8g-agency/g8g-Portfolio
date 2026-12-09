'use client'

import React from 'react'
import { motion } from 'motion/react'
import { PageContainer } from '../layout/PageContainer'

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
      className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden"
      aria-labelledby="brands-heading"
    >
      <PageContainer>
        <div className="flex flex-col items-center">
          <h3
            id="brands-heading"
            className="font-display text-2xl sm:text-3xl md:text-[2.15rem] font-bold text-text-primary text-center tracking-tight leading-snug mb-3 max-w-2xl"
          >
            Creative Media &amp; Brand Growth for Modern Brands.
          </h3>

          <p className="text-xs sm:text-sm text-text-muted max-w-md text-center mb-6 font-normal leading-relaxed">
            Across hospitality, luxury real estate, F&amp;B, travel, fashion, and digital products.
          </p>

          {/* Short pink-to-lavender gradient accent bar */}
          <div
            className="w-12 h-[3px] rounded-full bg-gradient-to-r from-accent to-lavender mb-10 sm:mb-12"
            aria-hidden="true"
          />

          {/* Clean Hairline-Bordered Continuous Motion Logo Ribbon */}
          <div className="w-full relative overflow-hidden border-y border-neutral-200/80 bg-white py-6 sm:py-7">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white via-white/85 to-transparent z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white via-white/85 to-transparent z-10"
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
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
