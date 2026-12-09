'use client'

import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { PageContainer } from '../layout/PageContainer'
import type { Project } from '@/data/projects'
import type { CaseStudyEnhancement, CaseStudyStoryStage } from '@/data/caseStudyEnhancements'

interface CaseStudyStoryAlternatingProps {
  project: Project
  enhancement: CaseStudyEnhancement
}

const STAGE_TITLES: Record<CaseStudyStoryStage['key'], string> = {
  overview: 'What G8G Media Created',
  challenge: 'Communication Objective',
  strategy: 'Creative Direction & Approach',
  execution: 'How the Work Was Produced',
  outcome: 'How the Finished Asset Serves the Brand',
}

function resolveStageImage(project: Project, frameTime: number): string {
  if (project.playbackId) {
    return `https://image.mux.com/${project.playbackId}/thumbnail.webp?time=${frameTime}&width=1080&height=675&fit_mode=smartcrop`
  }
  return project.thumbnail || '/g8g-media-logo.png'
}

export function CaseStudyStoryAlternating({
  project,
  enhancement,
}: CaseStudyStoryAlternatingProps) {
  const reduced = useReducedMotion()
  const stages = enhancement.storyStages

  return (
    <section
      id="project-story"
      aria-label="Project Story"
      className="py-12 md:py-20 bg-white border-b border-border-subtle"
    >
      <PageContainer>
        <div className="max-w-5xl mx-auto space-y-14 md:space-y-20">
          {stages.map((stage, index) => {
            // Even index (0, 2, 4 -> Sections 1, 3, 5): Image LEFT, Text RIGHT
            // Odd index  (1, 3    -> Sections 2, 4):    Text LEFT, Image RIGHT
            const isImageLeft = index % 2 === 0
            const imageSrc = resolveStageImage(project, stage.frameTime)
            const title = STAGE_TITLES[stage.key]

            return (
              <article
                key={stage.key}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Image Column */}
                <motion.div
                  initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className={`lg:col-span-6 ${isImageLeft ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-bg-subtle border border-border-subtle">
                    <img
                      src={imageSrc}
                      alt={stage.imageAlt}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                </motion.div>

                {/* Text Column */}
                <motion.div
                  initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className={`lg:col-span-6 ${isImageLeft ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="max-w-md">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-accent block mb-2.5">
                      {stage.heading}
                    </span>
                    <h2 className="font-display text-2xl sm:text-[28px] font-bold text-text-primary tracking-tight leading-[1.18] mb-3.5">
                      {title}
                    </h2>
                    <p className="font-body text-sm sm:text-base text-text-muted leading-[1.7]">
                      {stage.summary}
                    </p>
                  </div>
                </motion.div>
              </article>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}
