import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { calculateReadingTimeFromLexical, isValidBlogImagePath } from './blogValidation'

export interface BlogCategoryItem {
  id: string
  name: string
  slug: string
  description?: string
  seoTitle?: string
  seoDescription?: string
}

export interface BlogPostItem {
  id: string
  slug: string
  title: string
  excerpt: string
  content: unknown
  category: BlogCategoryItem | null
  tags: string[]
  authorName: string
  authorRole: string
  authorAvatarPath?: string
  featuredImagePath?: string
  featuredImageAlt: string
  featuredImageWidth: number
  featuredImageHeight: number
  playbackId?: string
  videoUrl?: string
  readingTimeMinutes: number
  showTableOfContents: boolean
  relatedPosts: BlogPostItem[]
  seoTitle?: string
  seoDescription?: string
  canonicalUrl?: string
  ogImagePath?: string
  noIndex: boolean
  status: 'draft' | 'published'
  publishedAt?: string
  createdAt?: string
  updatedAt?: string
}

export interface PaginatedBlogPosts {
  posts: BlogPostItem[]
  totalDocs: number
  totalPages: number
  page: number
  hasPrevPage: boolean
  hasNextPage: boolean
}

function hasDatabaseConfig(): boolean {
  return Boolean(process.env.DATABASE_URI || process.env.DATABASE_URL)
}

function mapCategory(raw: unknown): BlogCategoryItem | null {
  if (!raw || typeof raw !== 'object') return null
  const cat = raw as Record<string, unknown>
  if (typeof cat.slug !== 'string' || typeof cat.name !== 'string') return null
  const seo = (cat.seo as Record<string, unknown> | undefined) || {}
  return {
    id: String(cat.id ?? cat.slug),
    name: cat.name,
    slug: cat.slug,
    description: typeof cat.description === 'string' ? cat.description : undefined,
    seoTitle: typeof seo.title === 'string' && seo.title ? seo.title : undefined,
    seoDescription:
      typeof seo.description === 'string' && seo.description ? seo.description : undefined,
  }
}

export function mapPayloadPostToFrontend(
  doc: Record<string, unknown>,
  depthLimit = 1,
): BlogPostItem {
  const seo = (doc.seo as Record<string, unknown> | undefined) || {}
  const video =
    doc.featuredVideo && typeof doc.featuredVideo === 'object'
      ? (doc.featuredVideo as { status?: string; muxPlaybackId?: string | null })
      : null
  const playbackId =
    video && video.status === 'ready' && typeof video.muxPlaybackId === 'string'
      ? video.muxPlaybackId
      : undefined
  const videoUrl = playbackId ? `https://stream.mux.com/${playbackId}.m3u8` : undefined

  const mediaDoc =
    doc.featuredImage && typeof doc.featuredImage === 'object'
      ? (doc.featuredImage as {
          url?: string | null
          alt?: string | null
          width?: number | null
          height?: number | null
          sizes?: {
            card?: { url?: string | null; width?: number | null; height?: number | null }
            og?: { url?: string | null }
          }
        })
      : null
  const mediaCardUrl = mediaDoc?.sizes?.card?.url || mediaDoc?.url || undefined
  const mediaOgUrl = mediaDoc?.sizes?.og?.url || mediaDoc?.url || undefined

  const rawFeaturedPath =
    typeof doc.featuredImagePath === 'string' && isValidBlogImagePath(doc.featuredImagePath)
      ? doc.featuredImagePath.trim()
      : mediaCardUrl
  const rawAvatarPath =
    typeof doc.authorAvatarPath === 'string' && isValidBlogImagePath(doc.authorAvatarPath)
      ? doc.authorAvatarPath.trim()
      : undefined
  const rawOgPath =
    typeof seo.ogImagePath === 'string' && isValidBlogImagePath(seo.ogImagePath)
      ? seo.ogImagePath.trim()
      : mediaOgUrl

  const tags = Array.isArray(doc.tags)
    ? doc.tags
        .map((t) => (t && typeof t === 'object' ? (t as { tag?: string }).tag : undefined))
        .filter((x): x is string => Boolean(x))
    : []

  const relatedPosts =
    depthLimit > 0 && Array.isArray(doc.relatedPosts)
      ? doc.relatedPosts
          .filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object' && 'slug' in r))
          .filter((r) => r.status === 'published')
          .map((r) => mapPayloadPostToFrontend(r, 0))
      : []

  const manualReadingTime =
    typeof doc.readingTimeMinutes === 'number' ? doc.readingTimeMinutes : undefined

  return {
    id: String(doc.id ?? doc.slug ?? ''),
    slug: String(doc.slug ?? ''),
    title: String(doc.title ?? ''),
    excerpt: typeof doc.excerpt === 'string' ? doc.excerpt : '',
    content: doc.content ?? null,
    category: mapCategory(doc.category),
    tags,
    authorName:
      typeof doc.authorName === 'string' && doc.authorName.trim().length > 0
        ? doc.authorName.trim()
        : 'Harsh Raj',
    authorRole:
      typeof doc.authorRole === 'string' && doc.authorRole.trim().length > 0
        ? doc.authorRole.trim()
        : 'G8G Media Editorial Team',
    authorAvatarPath: rawAvatarPath,
    featuredImagePath: rawFeaturedPath,
    featuredImageAlt:
      typeof doc.featuredImageAlt === 'string' && doc.featuredImageAlt.trim().length > 0
        ? doc.featuredImageAlt.trim()
        : typeof mediaDoc?.alt === 'string' && mediaDoc.alt.trim().length > 0
          ? mediaDoc.alt.trim()
          : String(doc.title ?? 'G8G Media Blog Article'),
    featuredImageWidth:
      typeof doc.featuredImageWidth === 'number' && doc.featuredImageWidth > 0
        ? doc.featuredImageWidth
        : mediaDoc?.sizes?.card?.width || mediaDoc?.width || 1200,
    featuredImageHeight:
      typeof doc.featuredImageHeight === 'number' && doc.featuredImageHeight > 0
        ? doc.featuredImageHeight
        : mediaDoc?.sizes?.card?.height || mediaDoc?.height || 750,
    playbackId,
    videoUrl,
    readingTimeMinutes: calculateReadingTimeFromLexical(doc.content, manualReadingTime),
    showTableOfContents: Boolean(doc.showTableOfContents),
    relatedPosts,
    seoTitle: typeof seo.title === 'string' && seo.title ? seo.title : undefined,
    seoDescription:
      typeof seo.description === 'string' && seo.description ? seo.description : undefined,
    canonicalUrl:
      typeof seo.canonicalUrl === 'string' && seo.canonicalUrl ? seo.canonicalUrl : undefined,
    ogImagePath: rawOgPath || rawFeaturedPath,
    noIndex: Boolean(seo.noIndex),
    status: doc.status === 'published' ? 'published' : 'draft',
    publishedAt: typeof doc.publishedAt === 'string' ? doc.publishedAt : undefined,
    createdAt: typeof doc.createdAt === 'string' ? doc.createdAt : undefined,
    updatedAt: typeof doc.updatedAt === 'string' ? doc.updatedAt : undefined,
  }
}

export async function getBlogCategories(): Promise<BlogCategoryItem[]> {
  if (!hasDatabaseConfig()) return []

  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'blog-categories',
      sort: 'name',
      limit: 50,
      overrideAccess: false,
    })
    return (res.docs || [])
      .map((d) => mapCategory(d))
      .filter((c): c is BlogCategoryItem => Boolean(c))
  } catch (err) {
    console.warn('[CMS Blog] Failed to load categories:', err)
    return []
  }
}

export async function getPublishedPosts(options?: {
  categorySlug?: string
  searchQuery?: string
  page?: number
  limit?: number
}): Promise<PaginatedBlogPosts> {
  const safePage = Math.max(1, Math.floor(options?.page ?? 1))
  const safeLimit = Math.max(1, Math.min(24, Math.floor(options?.limit ?? 6)))

  if (!hasDatabaseConfig()) {
    return {
      posts: [],
      totalDocs: 0,
      totalPages: 1,
      page: 1,
      hasPrevPage: false,
      hasNextPage: false,
    }
  }

  try {
    const payload = await getPayload({ config })
    const conditions: Where[] = [
      {
        status: {
          equals: 'published',
        },
      },
    ]

    if (options?.categorySlug && options.categorySlug.trim().length > 0) {
      const catRes = await payload.find({
        collection: 'blog-categories',
        where: { slug: { equals: options.categorySlug.trim() } },
        limit: 1,
        depth: 0,
        overrideAccess: false,
      })
      const catId = catRes.docs?.[0]?.id
      if (!catId) {
        return {
          posts: [],
          totalDocs: 0,
          totalPages: 1,
          page: 1,
          hasPrevPage: false,
          hasNextPage: false,
        }
      }
      conditions.push({
        category: {
          equals: catId,
        },
      })
    }

    if (options?.searchQuery && options.searchQuery.trim().length > 0) {
      const q = options.searchQuery.trim()
      conditions.push({
        or: [
          { title: { like: q } },
          { excerpt: { like: q } },
        ],
      })
    }

    const res = await payload.find({
      collection: 'posts',
      where: { and: conditions },
      sort: '-publishedAt',
      page: safePage,
      limit: safeLimit,
      depth: 1,
      overrideAccess: false,
    })

    return {
      posts: (res.docs || []).map((d) =>
        mapPayloadPostToFrontend(d as unknown as Record<string, unknown>),
      ),
      totalDocs: res.totalDocs ?? 0,
      totalPages: Math.max(1, res.totalPages ?? 1),
      page: res.page ?? safePage,
      hasPrevPage: Boolean(res.hasPrevPage),
      hasNextPage: Boolean(res.hasNextPage),
    }
  } catch (err) {
    console.warn('[CMS Blog] Failed to load published posts:', err)
    return {
      posts: [],
      totalDocs: 0,
      totalPages: 1,
      page: 1,
      hasPrevPage: false,
      hasNextPage: false,
    }
  }
}

export async function getPostBySlugForView(
  slug: string,
  options?: { includeDrafts?: boolean },
): Promise<BlogPostItem | undefined> {
  if (!hasDatabaseConfig()) return undefined

  try {
    const payload = await getPayload({ config })
    const conditions: Where[] = [{ slug: { equals: slug } }]
    if (!options?.includeDrafts) {
      conditions.push({ status: { equals: 'published' } })
    }

    const res = await payload.find({
      collection: 'posts',
      where: { and: conditions },
      limit: 1,
      depth: 2,
      overrideAccess: Boolean(options?.includeDrafts),
    })

    if (res.docs[0]) {
      return mapPayloadPostToFrontend(res.docs[0] as unknown as Record<string, unknown>, 1)
    }
    return undefined
  } catch (err) {
    console.warn('[CMS Blog] Failed to load post by slug:', err)
    return undefined
  }
}

export async function getPublishedPostSlugs(): Promise<string[]> {
  const { posts } = await getPublishedPosts({ limit: 100 })
  return posts.map((p) => p.slug)
}

export async function getPublishedPostSitemapEntries(): Promise<
  Array<{ slug: string; updatedAt?: string }>
> {
  if (!hasDatabaseConfig()) return []

  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { status: { equals: 'published' } },
          {
            or: [
              { 'seo.noIndex': { equals: false } },
              { 'seo.noIndex': { exists: false } },
            ],
          },
        ],
      },
      sort: '-publishedAt',
      limit: 100,
      depth: 0,
      overrideAccess: false,
    })

    return (res.docs || []).map((d) => {
      const doc = d as unknown as Record<string, unknown>
      return {
        slug: String(doc.slug ?? ''),
        updatedAt: typeof doc.updatedAt === 'string' ? doc.updatedAt : undefined,
      }
    }).filter((e) => e.slug.length > 0)
  } catch {
    return []
  }
}
