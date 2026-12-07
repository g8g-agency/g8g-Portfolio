'use client'

import React from 'react'
import { Project } from '@/data/projects'
import { VideoPlayer } from '../video/VideoPlayer'

interface ProjectMediaProps {
  project: Project
  className?: string
}

export function ProjectMedia({ project, className }: ProjectMediaProps) {
  const videoSrc = project.videoUrl || project.videoLoop

  if (!videoSrc && !project.playbackId) {
    if (project.thumbnail) {
      return (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary shadow-sm">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>
      )
    }

    return (
      <div
        className="relative w-full rounded-2xl border border-border-subtle bg-bg-primary p-8 sm:p-12 shadow-sm"
        aria-label={`${project.title} Overview`}
      >
        <div className="flex flex-col gap-4 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            {project.eyebrow || project.categoryLabel}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
            {project.title}
          </h3>
          {project.whatWeMade && (
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              {project.whatWeMade}
            </p>
          )}
          {project.deliverables && project.deliverables.length > 0 && (
            <div className="pt-4 border-t border-border-subtle flex flex-wrap gap-2">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full bg-bg-secondary border border-border-subtle font-mono text-xs text-text-primary"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <VideoPlayer
      src={videoSrc}
      playbackId={project.playbackId}
      videoId={project.id}
      poster={project.thumbnail}
      title={project.title}
      aspect={project.aspect}
      autoPlay={true}
      loop={true}
      muted={true}
      className={className}
      badgeLabel={project.format || '4K UHD MASTER'}
    />
  )
}
