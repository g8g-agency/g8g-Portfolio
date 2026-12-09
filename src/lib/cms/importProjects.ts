import { projects as localProjects, type Project } from '../../data/projects'
import { normalizeSlug } from '../../collections/Projects'

export interface SuppliedDraftProjectSeed {
  title: string
  slug: string
  category: Project['category']
  displayOrder: number
}

export const SUPPLIED_DRAFT_PROJECT_SEEDS: SuppliedDraftProjectSeed[] = [
  'Welcome Hotel by ITC',
  'The Shawarma Factory',
  'Real Estate',
  'Portfolio',
  'Nishkar',
  'MakeMyTrip',
  'Giordano',
  'Project Set',
].map((title, idx) => ({
  title,
  slug: normalizeSlug(title),
  category: 'product-video',
  displayOrder: 100 + idx,
}))

export interface ProjectsImportAdapter {
  findBySlug: (slug: string) => Promise<{ id: string | number; slug: string } | null>
  createProject: (data: Record<string, unknown>) => Promise<{ id: string | number; slug: string }>
}

export interface ProjectsMigrationReport {
  created: string[]
  draftsCreated: string[]
  skipped: string[]
  errors: Array<{ slug: string; error: string }>
}

export function mapLocalProjectToPayloadData(
  project: Project,
  displayOrder: number,
): Record<string, unknown> {
  return {
    title: project.title,
    slug: project.slug,
    eyebrow: project.eyebrow || undefined,
    clientName: project.clientName || undefined,
    category: project.category,
    categoryLabel: project.categoryLabel,
    shortDescription: project.description,
    problem: project.problem || undefined,
    whatWeMade: project.whatWeMade || undefined,
    challenge: project.challenge,
    solution: project.solution,
    deliverables: (project.deliverables || []).map((item) => ({ item })),
    technologies: (project.technologies || []).map((item) => ({ item })),
    tags: (project.tags || []).map((item) => ({ item })),
    results: (project.results || []).map((r) => ({
      description: r.description,
      verified: Boolean(r.verified),
    })),
    statusLabel: project.statusLabel,
    resultTag: project.result || undefined,
    format: project.format,
    duration: project.duration || undefined,
    aspect: project.aspect,
    accentColor: project.accentColor,
    gradient: project.gradient,
    nextProjectSlug: project.nextSlug,
    legacyMedia: {
      playbackId: project.playbackId || undefined,
      videoUrl: project.videoUrl || project.videoLoop || undefined,
      thumbnailUrl: project.thumbnail || undefined,
    },
    status: project.status === 'published' ? 'published' : 'draft',
    featured: Boolean(project.featured),
    featuredOnHomepage: Boolean(project.featured),
    displayOrder,
    completionYear: project.year || undefined,
  }
}

export async function runProjectsImport(
  adapter: ProjectsImportAdapter,
): Promise<ProjectsMigrationReport> {
  const report: ProjectsMigrationReport = {
    created: [],
    draftsCreated: [],
    skipped: [],
    errors: [],
  }

  // 1. Import verified projects from src/data/projects.ts
  for (let i = 0; i < localProjects.length; i++) {
    const project = localProjects[i]
    try {
      const existing = await adapter.findBySlug(project.slug)
      if (existing) {
        report.skipped.push(project.slug)
        continue
      }
      await adapter.createProject(mapLocalProjectToPayloadData(project, i + 1))
      report.created.push(project.slug)
    } catch (err) {
      report.errors.push({
        slug: project.slug,
        error: err instanceof Error ? err.message : 'Unknown error',
      })
    }
  }

  // 2. Create draft records for supplied project names with incomplete metadata
  for (const draft of SUPPLIED_DRAFT_PROJECT_SEEDS) {
    try {
      const existing = await adapter.findBySlug(draft.slug)
      if (existing) {
        report.skipped.push(draft.slug)
        continue
      }
      await adapter.createProject({
        title: draft.title,
        slug: draft.slug,
        category: draft.category,
        status: 'draft',
        featured: false,
        featuredOnHomepage: false,
        displayOrder: draft.displayOrder,
      })
      report.draftsCreated.push(draft.slug)
    } catch (err) {
      report.errors.push({
        slug: draft.slug,
        error: err instanceof Error ? err.message : 'Unknown error',
      })
    }
  }

  return report
}
