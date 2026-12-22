import crypto from 'crypto'
import net from 'net'
import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import {
  BlocksFeature,
  EXPERIMENTAL_TableFeature,
  FixedToolbarFeature,
  HorizontalRuleFeature,
  UploadFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { EDITORIAL_BLOCKS } from './collections/editorialBlocks'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Videos } from './collections/Videos'
import { Projects } from './collections/Projects'
import { BlogCategories } from './collections/BlogCategories'
import { Posts } from './collections/Posts'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Prevent Node.js Happy Eyeballs (250ms per-family timeout) from aborting dual-stack
// Neon Postgres connections when IPv4/TLS handshake exceeds 250ms.
if (typeof net.setDefaultAutoSelectFamily === 'function') {
  net.setDefaultAutoSelectFamily(false)
}

const MIN_SECRET_LENGTH = 32
let ephemeralDevSecret: string | undefined

function getPayloadSecret(): string {
  const configuredSecret = process.env.PAYLOAD_SECRET?.trim()
  const isBuildPhase =
    process.env.NEXT_PHASE === 'phase-production-build' ||
    process.argv.some((arg) => arg.includes('generate:types') || arg.includes('generate:importmap'))
  const isStrictRuntime =
    !isBuildPhase &&
    (process.env.NODE_ENV === 'production' ||
      process.env.VERCEL_ENV === 'production' ||
      process.env.VERCEL_ENV === 'preview')

  if (configuredSecret) {
    if (isStrictRuntime && configuredSecret.length < MIN_SECRET_LENGTH) {
      throw new Error(
        `PAYLOAD_SECRET must be at least ${MIN_SECRET_LENGTH} characters in production and preview environments.`,
      )
    }
    return configuredSecret
  }

  if (isStrictRuntime) {
    throw new Error(
      'PAYLOAD_SECRET environment variable is required in production and preview environments.',
    )
  }

  if (!ephemeralDevSecret) {
    if (!isBuildPhase) {
      console.warn(
        '[Payload Config] PAYLOAD_SECRET is not set. Using an ephemeral secret for local development only.',
      )
    }
    ephemeralDevSecret = crypto.randomBytes(32).toString('hex')
  }

  return ephemeralDevSecret
}

const isMigrationCommand = process.argv.some((arg) => arg.includes('migrate'))

function getDatabaseConnectionString(): string {
  if (isMigrationCommand && process.env.DATABASE_URL_UNPOOLED) {
    return process.env.DATABASE_URL_UNPOOLED
  }
  return process.env.DATABASE_URI || process.env.DATABASE_URL || ''
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '— G8G Media CMS',
    },
  },
  collections: [Users, Media, Videos, Projects, BlogCategories, Posts],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      FixedToolbarFeature(),
      HorizontalRuleFeature(),
      EXPERIMENTAL_TableFeature(),
      UploadFeature({
        collections: {
          media: {
            fields: [
              {
                name: 'caption',
                type: 'text',
                label: 'Image Caption',
              },
            ],
          },
        },
      }),
      BlocksFeature({
        blocks: EDITORIAL_BLOCKS,
      }),
    ],
  }),
  secret: getPayloadSecret(),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    // Schema is managed via explicit Payload migrations in src/migrations/;
    // disable automatic dev schema push ("Pulling schema from database...") on startup/HMR.
    push: false,
    pool: {
      connectionString: getDatabaseConnectionString(),
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
