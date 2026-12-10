import type { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import {
  calculateReadingTimeFromLexical,
  isValidBlogImagePath,
  normalizeBlogSlug,
} from '../lib/cms/blogValidation'

const isEditorOrAdmin = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin' || user?.role === 'editor'
const isAdminOnly = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin'

function safeRevalidatePost(slug?: string | null) {
  try {
    revalidatePath('/blog')
    revalidatePath('/sitemap.xml')
    if (slug) {
      revalidatePath(`/blog/${slug}`)
    }
  } catch {
    // Ignore outside Next.js request context
  }
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'authorName', 'status', 'publishedAt', 'updatedAt'],
    description:
      'Manage G8G Journal articles. Upload featured/inline images to Media, use /images/blog/ paths, or reuse Mux thumbnails.',
    preview: (doc) => {
      const slug = typeof doc?.slug === 'string' ? doc.slug : ''
      if (!slug) return null
      return `/api/preview?redirect=${encodeURIComponent(`/blog/${slug}`)}`
    },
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
      ({ data, originalDoc }) => {
        if (!data) return data

        if (typeof data.slug === 'string' && data.slug.trim().length > 0) {
          data.slug = normalizeBlogSlug(data.slug)
        } else if (typeof data.title === 'string' && data.title.trim().length > 0) {
          data.slug = normalizeBlogSlug(data.title)
        }

        const nextStatus = data.status ?? originalDoc?.status ?? 'draft'
        const featuredImage = data.featuredImage ?? originalDoc?.featuredImage
        const featuredImagePath = data.featuredImagePath ?? originalDoc?.featuredImagePath
        const mediaAlt =
          featuredImage && typeof featuredImage === 'object' && typeof (featuredImage as { alt?: unknown }).alt === 'string'
            ? ((featuredImage as { alt: string }).alt).trim()
            : undefined
        const featuredImageAlt = data.featuredImageAlt ?? originalDoc?.featuredImageAlt ?? mediaAlt
        if (!data.featuredImageAlt && mediaAlt) {
          data.featuredImageAlt = mediaAlt
        }

        if (featuredImagePath && !isValidBlogImagePath(featuredImagePath)) {
          throw new Error(
            'featuredImagePath must start with /images/blog/ or be a valid https://image.mux.com/ thumbnail URL.',
          )
        }

        const authorAvatarPath = data.authorAvatarPath ?? originalDoc?.authorAvatarPath
        if (authorAvatarPath && !isValidBlogImagePath(authorAvatarPath)) {
          throw new Error(
            'authorAvatarPath must start with /images/blog/ or be a valid https://image.mux.com/ thumbnail URL.',
          )
        }

        const seoGroup = (data.seo as Record<string, unknown> | undefined) ?? {}
        if (
          typeof seoGroup.ogImagePath === 'string' &&
          seoGroup.ogImagePath.trim().length > 0 &&
          !isValidBlogImagePath(seoGroup.ogImagePath)
        ) {
          throw new Error(
            'seo.ogImagePath must start with /images/blog/ or be a valid https://image.mux.com/ thumbnail URL.',
          )
        }

        if (nextStatus === 'published') {
          const hasMediaUpload = Boolean(featuredImage)
          const hasValidPath = typeof featuredImagePath === 'string' && featuredImagePath.trim().length > 0
          if (!hasMediaUpload && !hasValidPath) {
            throw new Error('Published posts require a featuredImage upload or a valid featuredImagePath.')
          }
          if (!featuredImageAlt || typeof featuredImageAlt !== 'string' || !featuredImageAlt.trim()) {
            throw new Error('Published posts require descriptive featuredImageAlt text.')
          }
          if (!data.publishedAt && !originalDoc?.publishedAt) {
            data.publishedAt = new Date().toISOString()
          }
        }

        const content = data.content ?? originalDoc?.content
        const manualReadingTime =
          data.readingTimeMinutes !== undefined
            ? data.readingTimeMinutes
            : originalDoc?.readingTimeMinutes
        data.readingTimeMinutes = calculateReadingTimeFromLexical(content, manualReadingTime)

        return data
      },
    ],
    afterChange: [
      ({ doc }) => {
        safeRevalidatePost(doc?.slug)
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        safeRevalidatePost(doc?.slug)
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Concise 1-3 sentence article summary displayed on /blog cards and meta descriptions.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'blog-categories',
      required: true,
      index: true,
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'authorName',
      type: 'text',
      defaultValue: 'Harsh Raj',
      required: true,
    },
    {
      name: 'authorRole',
      type: 'text',
      defaultValue: 'G8G Media Editorial Team',
    },
    {
      name: 'authorAvatarPath',
      type: 'text',
      admin: {
        description:
          'Optional verified portrait path under /images/blog/authors/. Leave blank to render HR initials.',
      },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Upload or select a featured image from Payload Media (recommended). Automatically provides responsive card and OG sizes.',
      },
    },
    {
      name: 'featuredImagePath',
      type: 'text',
      admin: {
        description:
          'Optional fallback path (/images/blog/...) or Mux thumbnail URL (https://image.mux.com/...) when not using a Media upload.',
      },
    },
    {
      name: 'featuredImageAlt',
      type: 'text',
      admin: {
        description: 'Required for published posts. Descriptive alt text for accessibility and SEO.',
      },
    },
    {
      name: 'featuredImageWidth',
      type: 'number',
      defaultValue: 1200,
    },
    {
      name: 'featuredImageHeight',
      type: 'number',
      defaultValue: 750,
    },
    {
      name: 'featuredVideo',
      type: 'relationship',
      relationTo: 'videos',
      admin: {
        description: 'Optional Mux video asset for video-backed editorial posts.',
      },
    },
    {
      name: 'readingTimeMinutes',
      type: 'number',
      min: 1,
      admin: {
        description: 'Auto-calculated from content (~200 wpm) unless manually overridden.',
      },
    },
    {
      name: 'showTableOfContents',
      type: 'checkbox',
      label: 'Show Table of Contents',
      defaultValue: false,
      admin: {
        description: 'Optional. When checked, displays an automatic Table of Contents from H2 and H3 headings.',
        position: 'sidebar',
      },
    },
    {
      name: 'relatedPosts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        {
          name: 'title',
          type: 'text',
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'canonicalUrl',
          type: 'text',
        },
        {
          name: 'ogImagePath',
          type: 'text',
          admin: {
            description: 'Optional /images/blog/... or Mux thumbnail URL override for Open Graph.',
          },
        },
        {
          name: 'noIndex',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      index: true,
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
