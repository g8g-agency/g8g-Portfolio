import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/data/projects'

interface BlogProjectGridProps {
  projects: Project[]
}

export function BlogProjectGrid({ projects }: BlogProjectGridProps) {
  const displayProjects = projects.slice(0, 6)
  if (displayProjects.length === 0) return null

  return (
    <section className="py-12 sm:py-16" aria-labelledby="blog-latest-projects-heading">
      <div className="mx-auto w-[min(100%-32px,1120px)]">
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-block rounded-full bg-white border border-[#E5E7EB] px-3 py-1 text-[11px] font-medium text-[#62616A] mb-3">
            Portfolio
          </span>
          <h2
            id="blog-latest-projects-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]"
          >
            Latest Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayProjects.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.slug}`}
              className="group rounded-xl bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] p-3.5 transition-all hover:shadow-[0_4px_24px_-2px_rgba(17,18,21,0.06)] flex flex-col"
            >
              <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#F3F4F6] border border-[#E9E6EB]">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} — ${project.categoryLabel}`}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[#62616A]">
                    {project.categoryLabel}
                  </div>
                )}
              </div>

              <div className="pt-3.5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-semibold text-[#111111] truncate">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#62616A] truncate">
                    {project.categoryLabel}
                    {project.tags && project.tags.length > 0 ? ` · ${project.tags[0]}` : ''}
                  </p>
                </div>
                <span className="shrink-0 text-[#62616A] group-hover:text-[#111111] transition-colors" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
