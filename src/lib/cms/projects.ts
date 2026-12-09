import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { projects as localProjects, type Project, type ProjectCategory } from '@/data/projects'

export interface CmsProject extends Project {
  seoTitle?: string
  seoDescription?: string
  ogImage?: string
  canonicalUrl?: string
}

interface PopulatedVideo {
  id?: string | number
  status?: string | null
  muxPlaybackId?: string | null
  thumbnailUrl?: string | null
  duration?: number | null
}

interface PopulatedMedia {
  url?: string | null
  alt?: string | null
}

function extractMediaUrl(media: unknown): string | undefined {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as PopulatedMedia).url
    return typeof url === 'string' && url.length > 0 ? url : undefined
  }
  return undefined
}

function extractReadyVideo(video: unknown): PopulatedVideo | undefined {
  if (video && typeof video === 'object' && 'muxPlaybackId' in video) {
    const v = video as PopulatedVideo
    if (v.status === 'ready' && v.muxPlaybackId) {
      return v
    }
  }
  return undefined
}

export function mapPayloadProjectToFrontend(doc: Record<string, unknown>): CmsProject {
  const readyVideo = extractReadyVideo(doc.featuredVideo)
  const legacy = (doc.legacyMedia as Record<string, unknown> | undefined) || {}

  const playbackId =
    readyVideo?.muxPlaybackId ||
    (typeof legacy.playbackId === 'string' && legacy.playbackId.length > 0
      ? legacy.playbackId
      : undefined)

  const videoUrl = playbackId
    ? `https://stream.mux.com/${playbackId}.m3u8`
    : typeof legacy.videoUrl === 'string' && legacy.videoUrl.length > 0
    ? legacy.videoUrl
    : undefined

  const thumbnail =
    extractMediaUrl(doc.posterImage) ||
    extractMediaUrl(doc.thumbnailImage) ||
    readyVideo?.thumbnailUrl ||
    (typeof legacy.thumbnailUrl === 'string' && legacy.thumbnailUrl.length > 0
      ? legacy.thumbnailUrl
      : undefined) ||
    (playbackId
      ? `https://image.mux.com/${playbackId}/thumbnail.webp?time=2&width=1920&height=1080&fit_mode=smartcrop`
      : undefined)

  const seo = (doc.seo as Record<string, unknown> | undefined) || {}
  const ogImage = extractMediaUrl(seo.ogImage) || thumbnail

  const category = (typeof doc.category === 'string'
    ? doc.category
    : 'product-video') as ProjectCategory

  const deliverables = Array.isArray(doc.deliverables)
    ? doc.deliverables
        .map((d) => (d && typeof d === 'object' ? (d as { item?: string }).item : undefined))
        .filter((x): x is string => Boolean(x))
    : []

  const technologies = Array.isArray(doc.technologies)
    ? doc.technologies
        .map((t) => (t && typeof t === 'object' ? (t as { item?: string }).item : undefined))
        .filter((x): x is string => Boolean(x))
    : []

  const tags = Array.isArray(doc.tags)
    ? doc.tags
        .map((t) => (t && typeof t === 'object' ? (t as { item?: string }).item : undefined))
        .filter((x): x is string => Boolean(x))
    : []

  const results = Array.isArray(doc.results)
    ? doc.results
        .filter((r): r is { description: string; verified?: boolean } =>
          Boolean(r && typeof r === 'object' && 'description' in r),
        )
        .map((r) => ({
          description: r.description,
          verified: Boolean(r.verified),
        }))
    : []

  return {
    id: String(doc.id ?? doc.slug ?? ''),
    slug: String(doc.slug ?? ''),
    title: String(doc.title ?? ''),
    eyebrow: typeof doc.eyebrow === 'string' ? doc.eyebrow : undefined,
    category,
    categoryLabel:
      typeof doc.categoryLabel === 'string' && doc.categoryLabel.length > 0
        ? doc.categoryLabel
        : category.replace('-', ' ').toUpperCase(),
    tags,
    duration: typeof doc.duration === 'string' ? doc.duration : undefined,
    description: typeof doc.shortDescription === 'string' ? doc.shortDescription : '',
    problem: typeof doc.problem === 'string' ? doc.problem : undefined,
    whatWeMade: typeof doc.whatWeMade === 'string' ? doc.whatWeMade : undefined,
    result: typeof doc.resultTag === 'string' ? doc.resultTag : undefined,
    status: doc.status === 'published' ? 'published' : 'concept',
    statusLabel:
      typeof doc.statusLabel === 'string' && doc.statusLabel.length > 0
        ? doc.statusLabel
        : doc.status === 'published'
        ? 'Published'
        : 'Draft',
    featured: Boolean(doc.featured),
    thumbnail,
    videoUrl,
    playbackId,
    clientName: typeof doc.clientName === 'string' ? doc.clientName : undefined,
    year: typeof doc.completionYear === 'number' ? doc.completionYear : undefined,
    createdAt: typeof doc.createdAt === 'string' ? doc.createdAt : undefined,
    updatedAt: typeof doc.updatedAt === 'string' ? doc.updatedAt : undefined,
    challenge: typeof doc.challenge === 'string' ? doc.challenge : '',
    solution: typeof doc.solution === 'string' ? doc.solution : '',
    deliverables,
    technologies,
    results,
    aspect:
      doc.aspect === '4/3' || doc.aspect === '9/16' || doc.aspect === '16/9'
        ? doc.aspect
        : '16/9',
    format: typeof doc.format === 'string' ? doc.format : '4K Master',
    accentColor: typeof doc.accentColor === 'string' ? doc.accentColor : '#FF2E79',
    gradient:
      typeof doc.gradient === 'string' && doc.gradient.length > 0
        ? doc.gradient
        : 'from-[#FAFAF8] via-[#FFFFFF] to-[#FFFFFF]',
    nextSlug: typeof doc.nextProjectSlug === 'string' ? doc.nextProjectSlug : '',
    seoTitle: typeof seo.title === 'string' && seo.title.length > 0 ? seo.title : undefined,
    seoDescription:
      typeof seo.description === 'string' && seo.description.length > 0
        ? seo.description
        : undefined,
    ogImage,
    canonicalUrl:
      typeof seo.canonicalUrl === 'string' && seo.canonicalUrl.length > 0
        ? seo.canonicalUrl
        : undefined,
  }
}

function hasDatabaseConfig(): boolean {
  return Boolean(process.env.DATABASE_URI?.trim() || process.env.DATABASE_URL?.trim())
}

export async function getPublishedProjects(): Promise<CmsProject[]> {
  if (!hasDatabaseConfig()) {
    return localProjects.filter((p) => p.status === 'published')
  }

  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'projects',
      where: {
        status: {
          equals: 'published',
        },
      },
      sort: 'displayOrder',
      limit: 100,
      depth: 1,
      overrideAccess: false,
    })

    if (res.docs && res.docs.length > 0) {
      return res.docs.map((d) => mapPayloadProjectToFrontend(d as unknown as Record<string, unknown>))
    }
  } catch (err) {
    console.warn('[CMS Projects] Falling back to local project registry:', err)
  }

  return localProjects.filter((p) => p.status === 'published')
}

export async function getPublishedProjectBySlug(slug: string): Promise<CmsProject | undefined> {
  if (!hasDatabaseConfig()) {
    return localProjects.find((p) => p.slug === slug && p.status === 'published')
  }

  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'projects',
      where: {
        and: [
          { slug: { equals: slug } },
          { status: { equals: 'published' } },
        ],
      },
      limit: 1,
      depth: 1,
      overrideAccess: false,
    })

    if (res.docs[0]) {
      return mapPayloadProjectToFrontend(res.docs[0] as unknown as Record<string, unknown>)
    }
    return undefined
  } catch (err) {
    console.warn('[CMS Project] Falling back to local project lookup:', err)
    return localProjects.find((p) => p.slug === slug && p.status === 'published')
  }
}

export async function getPublishedProjectSlugs(): Promise<string[]> {
  const projects = await getPublishedProjects()
  return projects.map((p) => p.slug)
}

export async function getPublishedProjectSitemapEntries(): Promise<
  Array<{ slug: string; updatedAt?: string }>
> {
  const projects = await getPublishedProjects()
  return projects.map((p) => ({
    slug: p.slug,
    updatedAt: p.updatedAt,
  }))
}

export async function getProjectsForView(options?: {
  includeDrafts?: boolean
  includeInternal?: boolean
}): Promise<CmsProject[]> {
  if (!options?.includeDrafts) {
    return getPublishedProjects()
  }

  if (!hasDatabaseConfig()) {
    return localProjects
  }

  try {
    const payload = await getPayload({ config })
    const draftConditions: Where[] = [
      {
        status: {
          equals: 'draft',
        },
      },
      {
        or: [
          {
            featuredVideo: {
              exists: true,
            },
          },
          {
            slug: {
              equals: 'project-set',
            },
          },
        ],
      },
    ]

    if (!options?.includeInternal) {
      draftConditions.push({
        slug: {
          not_equals: 'nishkar',
        },
      })
    }

    const res = await payload.find({
      collection: 'projects',
      where: {
        or: [
          {
            status: {
              equals: 'published',
            },
          },
          {
            and: draftConditions,
          },
        ],
      },
      sort: 'displayOrder',
      limit: 100,
      depth: 1,
      overrideAccess: true,
    })

    if (res.docs && res.docs.length > 0) {
      return res.docs.map((d) => mapPayloadProjectToFrontend(d as unknown as Record<string, unknown>))
    }
  } catch (err) {
    console.warn('[CMS Projects] Falling back to published projects in preview:', err)
  }

  return getPublishedProjects()
}

export async function getProjectBySlugForView(
  slug: string,
  options?: { includeDrafts?: boolean; includeInternal?: boolean },
): Promise<CmsProject | undefined> {
  if (!options?.includeDrafts) {
    return getPublishedProjectBySlug(slug)
  }

  if (slug === 'nishkar' && !options?.includeInternal) {
    return undefined
  }

  if (!hasDatabaseConfig()) {
    return localProjects.find((p) => p.slug === slug)
  }

  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'projects',
      where: {
        slug: {
          equals: slug,
        },
      },
      limit: 1,
      depth: 1,
      overrideAccess: true,
    })

    if (res.docs[0]) {
      return mapPayloadProjectToFrontend(res.docs[0] as unknown as Record<string, unknown>)
    }
    return undefined
  } catch (err) {
    console.warn('[CMS Project] Falling back to published lookup in preview:', err)
    return getPublishedProjectBySlug(slug)
  }
}
