import { MuxConfigError } from './client'

export interface MuxWebhookHeaders {
  get(name: string): string | null
}

export interface MuxWebhookEvent {
  id: string
  type: string
  data: Record<string, unknown>
}

export interface MuxWebhookClient {
  webhooks: {
    unwrap: (
      body: string,
      headers: Record<string, string | undefined>,
      secret?: string | null,
    ) => Promise<MuxWebhookEvent>
  }
}

export interface WebhookVideoRecord {
  id: string | number
  status?: string | null
  muxUploadId?: string | null
  muxAssetId?: string | null
  muxPlaybackId?: string | null
  lastWebhookEventId?: string | null
}

export interface WebhookPayloadAdapter {
  find: (args: {
    collection: 'videos'
    where: Record<string, unknown>
    limit?: number
    overrideAccess?: boolean
  }) => Promise<{ docs: WebhookVideoRecord[] }>
  findByID: (args: {
    collection: 'videos'
    id: string | number
    overrideAccess?: boolean
  }) => Promise<WebhookVideoRecord | null>
  update: (args: {
    collection: 'videos'
    id: string | number
    data: Record<string, unknown>
    overrideAccess?: boolean
  }) => Promise<WebhookVideoRecord>
}

export interface WebhookResult {
  status: number
  body: Record<string, unknown>
}

function parsePassthroughVideoId(rawPassthrough: unknown): string | undefined {
  if (typeof rawPassthrough !== 'string' || rawPassthrough.trim().length === 0) {
    return undefined
  }
  try {
    const parsed = JSON.parse(rawPassthrough) as { videoId?: string | number }
    if (parsed.videoId !== undefined && parsed.videoId !== null) {
      return String(parsed.videoId)
    }
  } catch {
    // Ignore non-JSON passthrough
  }
  return undefined
}

async function findMatchingVideo(
  payload: WebhookPayloadAdapter,
  data: Record<string, unknown>,
  eventType: string,
): Promise<WebhookVideoRecord | null> {
  const assetId =
    eventType.startsWith('video.asset.') && typeof data.id === 'string'
      ? data.id
      : typeof data.asset_id === 'string'
      ? data.asset_id
      : undefined

  const uploadId =
    eventType.startsWith('video.upload.') && typeof data.id === 'string'
      ? data.id
      : typeof data.upload_id === 'string'
      ? data.upload_id
      : undefined

  if (assetId) {
    const byAsset = await payload.find({
      collection: 'videos',
      where: { muxAssetId: { equals: assetId } },
      limit: 1,
      overrideAccess: true,
    })
    if (byAsset.docs[0]) return byAsset.docs[0]
  }

  if (uploadId) {
    const byUpload = await payload.find({
      collection: 'videos',
      where: { muxUploadId: { equals: uploadId } },
      limit: 1,
      overrideAccess: true,
    })
    if (byUpload.docs[0]) return byUpload.docs[0]
  }

  const passthroughVideoId = parsePassthroughVideoId(data.passthrough)
  if (passthroughVideoId) {
    try {
      const byId = await payload.findByID({
        collection: 'videos',
        id: passthroughVideoId,
        overrideAccess: true,
      })
      if (byId) return byId
    } catch {
      // Invalid ID format or not found
    }
  }

  return null
}

function buildThumbnailUrl(playbackId?: string): string | null {
  if (!playbackId) return null
  return `https://image.mux.com/${playbackId}/thumbnail.webp?time=2&width=1920&height=1080&fit_mode=smartcrop`
}

export async function processMuxWebhook(params: {
  rawBody: string
  headers: Record<string, string | undefined>
  payload: WebhookPayloadAdapter
  getMux: () => MuxWebhookClient
  getWebhookSecret: () => string
  onRevalidate?: () => Promise<void> | void
}): Promise<WebhookResult> {
  let muxClient: MuxWebhookClient
  let webhookSecret: string

  try {
    muxClient = params.getMux()
    webhookSecret = params.getWebhookSecret()
  } catch (err) {
    const message =
      err instanceof MuxConfigError
        ? 'Mux webhook configuration is incomplete.'
        : 'Mux service unavailable.'
    return { status: 503, body: { error: message } }
  }

  let event: MuxWebhookEvent
  try {
    event = await muxClient.webhooks.unwrap(params.rawBody, params.headers, webhookSecret)
  } catch {
    return { status: 401, body: { error: 'Invalid Mux webhook signature.' } }
  }

  const supportedEvents = new Set([
    'video.upload.asset_created',
    'video.asset.ready',
    'video.asset.errored',
    'video.upload.errored',
  ])

  if (!supportedEvents.has(event.type)) {
    return { status: 200, body: { received: true, ignored: true, type: event.type } }
  }

  const video = await findMatchingVideo(params.payload, event.data, event.type)
  if (!video) {
    return { status: 200, body: { received: true, matched: false } }
  }

  if (video.lastWebhookEventId && video.lastWebhookEventId === event.id) {
    return { status: 200, body: { received: true, deduplicated: true, videoId: video.id } }
  }

  if (event.type === 'video.upload.asset_created') {
    const assetId = typeof event.data.asset_id === 'string' ? event.data.asset_id : undefined
    await params.payload.update({
      collection: 'videos',
      id: video.id,
      data: {
        ...(assetId ? { muxAssetId: assetId } : {}),
        status: video.status === 'ready' ? 'ready' : 'processing',
        lastWebhookEventId: event.id,
      },
      overrideAccess: true,
    })
    return { status: 200, body: { received: true, videoId: video.id, status: 'processing' } }
  }

  if (event.type === 'video.asset.ready') {
    const assetId = typeof event.data.id === 'string' ? event.data.id : undefined
    const playbackIds = Array.isArray(event.data.playback_ids)
      ? (event.data.playback_ids as Array<{ id?: string; policy?: string }>)
      : []
    const publicPlayback =
      playbackIds.find((p) => p.policy === 'public' && p.id) || playbackIds.find((p) => p.id)
    const playbackId = publicPlayback?.id

    if (
      video.status === 'ready' &&
      video.muxAssetId === assetId &&
      video.muxPlaybackId === playbackId
    ) {
      return { status: 200, body: { received: true, deduplicated: true, videoId: video.id } }
    }

    const duration = typeof event.data.duration === 'number' ? event.data.duration : undefined
    const aspectRatio =
      typeof event.data.aspect_ratio === 'string' ? event.data.aspect_ratio : undefined

    await params.payload.update({
      collection: 'videos',
      id: video.id,
      data: {
        ...(assetId ? { muxAssetId: assetId } : {}),
        ...(playbackId ? { muxPlaybackId: playbackId } : {}),
        ...(duration !== undefined ? { duration } : {}),
        ...(aspectRatio ? { aspectRatio } : {}),
        thumbnailUrl: buildThumbnailUrl(playbackId),
        status: 'ready',
        errorMessage: null,
        lastWebhookEventId: event.id,
      },
      overrideAccess: true,
    })

    if (params.onRevalidate) {
      await params.onRevalidate()
    }

    return {
      status: 200,
      body: { received: true, videoId: video.id, status: 'ready', playbackId },
    }
  }

  // video.asset.errored or video.upload.errored
  const errorsObj = event.data.errors as { messages?: string[] } | undefined
  const errorObj = event.data.error as { message?: string } | undefined
  const rawMessage =
    errorsObj?.messages?.[0] ||
    errorObj?.message ||
    'Mux reported an error while processing this video.'

  await params.payload.update({
    collection: 'videos',
    id: video.id,
    data: {
      status: 'errored',
      errorMessage: String(rawMessage).slice(0, 500),
      lastWebhookEventId: event.id,
    },
    overrideAccess: true,
  })

  return { status: 200, body: { received: true, videoId: video.id, status: 'errored' } }
}
