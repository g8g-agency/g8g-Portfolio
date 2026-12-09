import type { CollectionConfig } from 'payload'

const MAX_MEDIA_FILE_BYTES = 8 * 1024 * 1024 // 8 MB

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'mimeType', 'updatedAt'],
    description:
      'Upload editorial images (JPEG, PNG, WebP, AVIF up to 8 MB). Provide descriptive alt text for accessibility and SEO.',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    beforeValidate: [
      ({ data, req }) => {
        const fileSize = req?.file?.size ?? (data?.filesize as number | undefined)
        if (typeof fileSize === 'number' && fileSize > MAX_MEDIA_FILE_BYTES) {
          throw new Error(
            'Uploaded image exceeds the 8 MB limit. Please compress or resize the image before uploading.',
          )
        }
        return data
      },
    ],
  },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    adminThumbnail: 'thumbnail',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 480,
        height: 300,
        position: 'centre',
      },
      {
        name: 'card',
        width: 960,
        height: 540,
        position: 'centre',
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        position: 'centre',
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description: 'Descriptive alt text for accessibility and SEO.',
      },
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
}
