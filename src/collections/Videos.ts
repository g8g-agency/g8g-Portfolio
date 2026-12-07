import type { CollectionConfig } from 'payload'

export const VIDEO_STATUSES = [
  { label: 'Draft', value: 'draft' },
  { label: 'Uploading', value: 'uploading' },
  { label: 'Processing', value: 'processing' },
  { label: 'Ready', value: 'ready' },
  { label: 'Errored', value: 'errored' },
] as const

export type VideoStatus = (typeof VIDEO_STATUSES)[number]['value']

const isAuthenticatedUser = ({ req: { user } }: { req: { user: unknown } }) => Boolean(user)
const isEditorOrAdmin = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin' || user?.role === 'editor'
const isAdminOnly = ({ req: { user } }: { req: { user?: { role?: string } | null } }) =>
  user?.role === 'admin'

export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'duration', 'aspectRatio', 'updatedAt'],
    description: 'Manage Mux-hosted portfolio and showcase videos.',
  },
  timestamps: true,
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return {
        status: {
          equals: 'ready',
        },
      }
    },
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isAdminOnly,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'alt',
      type: 'text',
      label: 'Alt Text',
      admin: {
        description: 'Accessible description of the video content.',
      },
    },
    {
      name: 'muxUploader',
      type: 'ui',
      admin: {
        components: {
          Field: './components/admin/MuxVideoUploader#MuxVideoUploader',
        },
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      index: true,
      options: [...VIDEO_STATUSES],
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Controlled lifecycle state updated by the upload and Mux webhook pipeline.',
      },
    },
    {
      name: 'muxPlaybackId',
      type: 'text',
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'duration',
      type: 'number',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Video duration in seconds.',
      },
    },
    {
      name: 'aspectRatio',
      type: 'text',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'thumbnailUrl',
      type: 'text',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'muxUploadId',
      type: 'text',
      index: true,
      access: {
        read: isAuthenticatedUser,
      },
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'muxAssetId',
      type: 'text',
      index: true,
      access: {
        read: isAuthenticatedUser,
      },
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'errorMessage',
      type: 'text',
      access: {
        read: isAuthenticatedUser,
      },
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'lastWebhookEventId',
      type: 'text',
      access: {
        read: isAuthenticatedUser,
      },
      admin: {
        readOnly: true,
        hidden: true,
      },
    },
  ],
}
