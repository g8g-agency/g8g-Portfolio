import type { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { normalizeBlogSlug } from '../lib/cms/blogValidation'

const isEditorOrAdmin = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin' || user?.role === 'editor'
const isAdminOnly = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin'

function safeRevalidateBlogIndex() {
  try {
    revalidatePath('/blog')
    revalidatePath('/sitemap.xml')
  } catch {
    // Ignore outside Next.js request context
  }
}

export const BlogCategories: CollectionConfig = {
  slug: 'blog-categories',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'updatedAt'],
    description: 'Editorial categories for G8G Media blog articles.',
  },
  timestamps: true,
  access: {
    read: () => true,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isAdminOnly,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data
        if (typeof data.slug === 'string' && data.slug.trim().length > 0) {
          data.slug = normalizeBlogSlug(data.slug)
        } else if (typeof data.name === 'string' && data.name.trim().length > 0) {
          data.slug = normalizeBlogSlug(data.name)
        }
        return data
      },
    ],
    afterChange: [
      ({ doc }) => {
        safeRevalidateBlogIndex()
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        safeRevalidateBlogIndex()
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'URL-friendly category identifier (auto-generated from name if left blank).',
      },
    },
    {
      name: 'description',
      type: 'textarea',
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
      ],
    },
  ],
}
