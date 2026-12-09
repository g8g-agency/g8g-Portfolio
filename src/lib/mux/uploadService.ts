import { z } from 'zod'
import { MuxConfigError } from './client'

export const ALLOWED_VIDEO_MIME_TYPES = [
  'video/mp4',
  'video/quicktime',
  'video/webm',
  'video/x-matroska',
] as const

export const MAX_VIDEO_FILE_SIZE_BYTES = 5 * 1024 * 1024 * 1024 // 5 GB

export const uploadUrlRequestSchema = z.object({
  videoId: z.union([z.string().min(1), z.number().int().positive()]).optional(),
  title: z.string().trim().min(1, 'Video title is required.').max(200, 'Title must be 200 characters or fewer.'),
  description: z.string().trim().max(2000).optional(),
  alt: z.string().trim().max(300).optional(),
  fileName: z.string().trim().min(1).max(255).optional(),
  fileSize: z
    .number()
    .int()
    .positive('File size must be positive.')
    .max(MAX_VIDEO_FILE_SIZE_BYTES, 'File size exceeds the 5 GB limit.')
    .optional(),
  mimeType: z
    .enum(ALLOWED_VIDEO_MIME_TYPES, {
      message: 'Unsupported video format. Allowed formats: MP4, MOV, WebM, MKV.',
    })
    .optional(),
})

export type UploadUrlRequestInput = z.infer<typeof uploadUrlRequestSchema>

export interface AuthenticatedUser {
  id: string | number
  role?: string | null
}

export interface MuxUploadClient {
  video: {
    uploads: {
      create: (params: {
        cors_origin: string
        new_asset_settings: {
          playback_policies: Array<'public' | 'signed'>
          passthrough?: string
        }
      }) => Promise<{ id: string; url?: string }>
    }
  }
}

export interface VideoRecord {
  id: string | number
  status?: string | null
  muxUploadId?: string | null
}

export interface PayloadVideosAdapter {
  findByID: (args: { collection: 'videos'; id: string | number; overrideAccess?: boolean }) => Promise<VideoRecord | null>
  create: (args: {
    collection: 'videos'
    data: Record<string, unknown>
    overrideAccess?: boolean
  }) => Promise<VideoRecord>
  update: (args: {
    collection: 'videos'
    id: string | number
    data: Record<string, unknown>
    overrideAccess?: boolean
  }) => Promise<VideoRecord>
  delete: (args: { collection: 'videos'; id: string | number; overrideAccess?: boolean }) => Promise<unknown>
}

export interface ServiceResult<T = Record<string, unknown>> {
  status: number
  body: T
}

export function canManageVideos(user?: AuthenticatedUser | null): boolean {
  return Boolean(user && (user.role === 'admin' || user.role === 'editor'))
}

export async function createMuxUploadSession(params: {
  user?: AuthenticatedUser | null
  rawInput: unknown
  corsOrigin: string
  payload: PayloadVideosAdapter
  getMux: () => MuxUploadClient
}): Promise<ServiceResult> {
  if (!params.user) {
    return {
      status: 401,
      body: { error: 'Authentication required to create video uploads.' },
    }
  }

  if (!canManageVideos(params.user)) {
    return {
      status: 403,
      body: { error: 'You do not have permission to upload videos.' },
    }
  }

  const parsed = uploadUrlRequestSchema.safeParse(params.rawInput)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path.join('.') || 'form'
      fieldErrors[key] = issue.message
    }
    return {
      status: 422,
      body: { error: 'Invalid video upload metadata.', fieldErrors },
    }
  }

  const input = parsed.data

  let muxClient: MuxUploadClient
  try {
    muxClient = params.getMux()
  } catch (err) {
    const message =
      err instanceof MuxConfigError
        ? 'Mux video service is not configured.'
        : 'Video upload service unavailable.'
    return {
      status: 503,
      body: { error: message },
    }
  }

  let videoRecord: VideoRecord | null = null
  let createdNewRecord = false

  if (input.videoId !== undefined) {
    videoRecord = await params.payload.findByID({
      collection: 'videos',
      id: input.videoId,
      overrideAccess: true,
    })

    if (!videoRecord) {
      return {
        status: 404,
        body: { error: 'Video record not found.' },
      }
    }

    if (videoRecord.status === 'ready' || videoRecord.status === 'processing') {
      return {
        status: 409,
        body: { error: `Cannot replace upload while video status is "${videoRecord.status}".` },
      }
    }
  } else {
    videoRecord = await params.payload.create({
      collection: 'videos',
      data: {
        title: input.title,
        description: input.description || '',
        alt: input.alt || '',
        status: 'draft',
      },
      overrideAccess: true,
    })
    createdNewRecord = true
  }

  try {
    const upload = await muxClient.video.uploads.create({
      cors_origin: params.corsOrigin,
      new_asset_settings: {
        playback_policies: ['public'],
        passthrough: JSON.stringify({ videoId: String(videoRecord.id) }),
      },
    })

    if (!upload.url) {
      throw new Error('Mux did not return a direct upload URL.')
    }

    await params.payload.update({
      collection: 'videos',
      id: videoRecord.id,
      data: {
        title: input.title,
        ...(input.description !== undefined ? { description: input.description } : {}),
        ...(input.alt !== undefined ? { alt: input.alt } : {}),
        muxUploadId: upload.id,
        status: 'uploading',
        errorMessage: null,
      },
      overrideAccess: true,
    })

    return {
      status: 201,
      body: {
        videoId: videoRecord.id,
        uploadId: upload.id,
        uploadUrl: upload.url,
        status: 'uploading',
      },
    }
  } catch {
    if (createdNewRecord) {
      try {
        await params.payload.delete({
          collection: 'videos',
          id: videoRecord.id,
          overrideAccess: true,
        })
      } catch {
        // Ignore cleanup failure
      }
    } else {
      await params.payload.update({
        collection: 'videos',
        id: videoRecord.id,
        data: {
          status: 'errored',
          errorMessage: 'Failed to initialize Mux direct upload.',
        },
        overrideAccess: true,
      })
    }

    return {
      status: 502,
      body: { error: 'Failed to create Mux direct upload URL.' },
    }
  }
}

export async function markUploadProcessing(params: {
  user?: AuthenticatedUser | null
  videoId: string | number
  payload: PayloadVideosAdapter
}): Promise<ServiceResult> {
  if (!params.user) {
    return { status: 401, body: { error: 'Authentication required.' } }
  }
  if (!canManageVideos(params.user)) {
    return { status: 403, body: { error: 'Permission denied.' } }
  }

  const record = await params.payload.findByID({
    collection: 'videos',
    id: params.videoId,
    overrideAccess: true,
  })

  if (!record) {
    return { status: 404, body: { error: 'Video record not found.' } }
  }

  // Never mark 'ready' from client notification; only transition uploading -> processing.
  if (record.status === 'uploading' || record.status === 'draft') {
    await params.payload.update({
      collection: 'videos',
      id: record.id,
      data: {
        status: 'processing',
      },
      overrideAccess: true,
    })
  }

  return {
    status: 200,
    body: {
      videoId: record.id,
      status: record.status === 'ready' ? 'ready' : 'processing',
    },
  }
}
