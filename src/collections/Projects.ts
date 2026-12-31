import { ValidationError, type CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'

export const PROJECT_CATEGORIES = [
  { label: 'Product Videos', value: 'product-video' },
  { label: 'Explainer Videos', value: 'explainer-video' },
  { label: 'Brand Films', value: 'brand-film' },
  { label: 'Commercials & Ads', value: 'advertising' },
  { label: 'Animation & 3D animation', value: 'motion-graphics' },
  { label: 'Digital Product', value: 'digital-product' },
] as const

export const PROJECT_STATUSES = [
  { label: 'Draft', value: 'draft' },
  { label: 'Published', value: 'published' },
] as const

export function normalizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export async function validatePublishedProjectVideos(params: {
  status?: string | null
  featuredVideo?: unknown
  videoGallery?: unknown
  findVideoById: (id: string | number) => Promise<{ id: string | number; status?: string | null } | null>
}): Promise<void> {
  if (params.status !== 'published') return

  const idsToCheck: Array<string | number> = []

  const extractId = (val: unknown): string | number | undefined => {
    if (typeof val === 'string' || typeof val === 'number') return val
    if (val && typeof val === 'object' && 'id' in val) {
      const id = (val as { id?: unknown }).id
      if (typeof id === 'string' || typeof id === 'number') return id
    }
    return undefined
  }

  const featuredId = extractId(params.featuredVideo)
  if (featuredId !== undefined) idsToCheck.push(featuredId)

  if (Array.isArray(params.videoGallery)) {
    for (const item of params.videoGallery) {
      const id = extractId(item)
      if (id !== undefined) idsToCheck.push(id)
    }
  }

  for (const videoId of idsToCheck) {
    const video = await params.findVideoById(videoId)
    if (!video) {
      throw new ValidationError({
        errors: [
          {
            message: `Referenced video (${videoId}) does not exist.`,
            path: 'featuredVideo',
          },
        ],
      })
    }
    if (video.status !== 'ready') {
      throw new ValidationError({
        errors: [
          {
            message: `Only videos with status "ready" can be published on a project (video ${videoId} is "${video.status || 'unknown'}").`,
            path: 'featuredVideo',
          },
        ],
      })
    }
  }
}

const isEditorOrAdmin = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin' || user?.role === 'editor'
const isAdminOnly = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin'

function safeRevalidateProject(slug?: string | null) {
  try {
    revalidatePath('/')
    revalidatePath('/work')
    revalidatePath('/sitemap.xml')
    if (slug) {
      revalidatePath(`/work/${slug}`)
    }
  } catch {
    // Ignore when executed outside Next.js request lifecycle (e.g. CLI seed scripts or tests)
  }
}

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'clientName', 'category', 'status', 'featured', 'displayOrder', 'updatedAt'],
    description: 'Manage G8G Media portfolio case studies, Mux video links, and project SEO.',
  },
  timestamps: true,
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return {
        status: {
          equals: 'published',
        },
      }
    },
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isAdminOnly,
  },
  hooks: {
    beforeValidate: [
      async ({ data, req }) => {
        if (!data) return data

        if (typeof data.slug === 'string' && data.slug.trim().length > 0) {
          data.slug = normalizeSlug(data.slug)
        } else if (typeof data.title === 'string' && data.title.trim().length > 0) {
          data.slug = normalizeSlug(data.title)
        }

        await validatePublishedProjectVideos({
          status: data.status,
          featuredVideo: data.featuredVideo,
          videoGallery: data.videoGallery,
          findVideoById: async (id) => {
            try {
              const doc = await req.payload.findByID({
                collection: 'videos',
                id,
                overrideAccess: true,
                req,
              })
              return doc ? { id: doc.id, status: doc.status } : null
            } catch {
              return null
            }
          },
        })

        return data
      },
    ],
    afterChange: [
      ({ doc }) => {
        safeRevalidateProject(doc?.slug)
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        safeRevalidateProject(doc?.slug)
        return doc
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Project Information',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              maxLength: 200,
            },
            {
              name: 'slug',
              type: 'text',
              required: true,
              unique: true,
              index: true,
              admin: {
                description: 'URL-friendly unique identifier (e.g. "nexa-audio-commercial").',
              },
            },
            {
              name: 'eyebrow',
              type: 'text',
            },
            {
              name: 'clientName',
              type: 'text',
              label: 'Client / Brand Name',
            },
            {
              name: 'industry',
              type: 'text',
            },
            {
              name: 'category',
              type: 'select',
              required: true,
              defaultValue: 'product-video',
              options: [...PROJECT_CATEGORIES],
            },
            {
              name: 'categoryLabel',
              type: 'text',
            },
            {
              name: 'shortDescription',
              type: 'textarea',
              maxLength: 400,
            },
            {
              name: 'fullDescription',
              type: 'richText',
            },
            {
              name: 'problem',
              type: 'textarea',
            },
            {
              name: 'whatWeMade',
              type: 'textarea',
            },
            {
              name: 'challenge',
              type: 'textarea',
            },
            {
              name: 'solution',
              type: 'textarea',
            },
            {
              name: 'servicesProvided',
              type: 'array',
              fields: [
                {
                  name: 'service',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'deliverables',
              type: 'array',
              fields: [
                {
                  name: 'item',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'technologies',
              type: 'array',
              fields: [
                {
                  name: 'item',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'tags',
              type: 'array',
              fields: [
                {
                  name: 'item',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'results',
              type: 'array',
              fields: [
                {
                  name: 'description',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'verified',
                  type: 'checkbox',
                  defaultValue: true,
                },
              ],
            },
            {
              name: 'statusLabel',
              type: 'text',
            },
            {
              name: 'resultTag',
              type: 'text',
            },
            {
              name: 'format',
              type: 'text',
            },
            {
              name: 'duration',
              type: 'text',
            },
            {
              name: 'aspect',
              type: 'select',
              defaultValue: '16/9',
              options: [
                { label: '16:9 Widescreen', value: '16/9' },
                { label: '4:3 Standard', value: '4/3' },
                { label: '9:16 Vertical', value: '9/16' },
              ],
            },
            {
              name: 'accentColor',
              type: 'text',
              defaultValue: '#FF2E79',
            },
            {
              name: 'gradient',
              type: 'text',
            },
            {
              name: 'nextProjectSlug',
              type: 'text',
            },
          ],
        },
        {
          label: 'Media & Mux Video',
          fields: [
            {
              name: 'featuredVideo',
              type: 'relationship',
              relationTo: 'videos',
              filterOptions: {
                status: {
                  equals: 'ready',
                },
              },
              admin: {
                description: 'Select a ready video from the Mux Videos collection.',
              },
            },
            {
              name: 'videoGallery',
              type: 'relationship',
              relationTo: 'videos',
              hasMany: true,
              filterOptions: {
                status: {
                  equals: 'ready',
                },
              },
              admin: {
                description: 'Optional additional ready videos for this project.',
              },
            },
            {
              name: 'thumbnailImage',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'posterImage',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'additionalImages',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
            },
            {
              name: 'mediaAltText',
              type: 'text',
            },
            {
              name: 'legacyMedia',
              type: 'group',
              admin: {
                description:
                  'Fallback media references preserved from initial import until replaced by Payload Media / Videos.',
              },
              fields: [
                {
                  name: 'playbackId',
                  type: 'text',
                },
                {
                  name: 'videoUrl',
                  type: 'text',
                },
                {
                  name: 'thumbnailUrl',
                  type: 'text',
                },
              ],
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'seo',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'SEO Title',
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'SEO Description',
                },
                {
                  name: 'ogImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Open Graph Image',
                },
                {
                  name: 'canonicalUrl',
                  type: 'text',
                  label: 'Canonical URL',
                  admin: {
                    description: 'Optional override; defaults to https://www.g8g.agency/work/<slug>.',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      index: true,
      options: [...PROJECT_STATUSES],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'featuredOnHomepage',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 100,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'completionYear',
      type: 'number',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
