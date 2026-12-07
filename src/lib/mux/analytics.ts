import mux from 'mux-embed'

export const DEFAULT_PLAYER_NAME = 'G8G Media Video Player'
export const DEFAULT_VIDEO_SERIES = 'G8G Media Portfolio'
export const DEFAULT_PLAYER_VERSION = '0.1.0'

export interface MuxVideoMetadataInput {
  envKey?: string
  videoId?: string
  playbackId?: string
  title?: string
  playerInitTime: number
  playerVersion?: string
}

export interface MuxMonitorInstance {
  deleted?: boolean
  destroy?: () => void
  emit?: (event: 'videochange', data?: Record<string, unknown>) => void
  addHLSJS?: (options: { hlsjs: any; Hls?: any }) => void
  removeHLSJS?: () => void
}

export interface MonitoredVideoElement {
  mux?: MuxMonitorInstance
}

export type VideoTarget = HTMLVideoElement | MonitoredVideoElement | null | undefined

export interface MuxEmbedLike {
  monitor: (
    player: any,
    options: {
      debug?: boolean
      disableCookies?: boolean
      respectDoNotTrack?: boolean
      hlsjs?: any
      Hls?: any
      data: Record<string, unknown>
    },
  ) => void
}

export function getMuxDataEnvKey(): string | undefined {
  const key = process.env.NEXT_PUBLIC_MUX_DATA_ENV_KEY?.trim()
  return key && key.length > 0 ? key : undefined
}

export function buildMuxVideoMetadata(input: MuxVideoMetadataInput): Record<string, unknown> {
  const stableVideoId = input.videoId || input.playbackId || input.title || 'unknown-video'

  return {
    ...(input.envKey ? { env_key: input.envKey } : {}),
    video_id: stableVideoId,
    video_title: input.title || 'Video Showcase',
    video_series: DEFAULT_VIDEO_SERIES,
    video_stream_type: 'on-demand',
    player_name: DEFAULT_PLAYER_NAME,
    player_version: input.playerVersion || DEFAULT_PLAYER_VERSION,
    player_init_time: input.playerInitTime,
  }
}

export function attachMuxMonitor(params: {
  videoEl: VideoTarget
  envKey?: string
  hlsInstance?: unknown
  HlsConstructor?: unknown
  metadata: Record<string, unknown>
  sdk?: MuxEmbedLike
}): boolean {
  const { videoEl, envKey, hlsInstance, HlsConstructor, metadata, sdk = mux } = params
  if (!videoEl || !envKey) return false

  try {
    if (videoEl.mux && !videoEl.mux.deleted) {
      videoEl.mux.emit?.('videochange', {
        video_id: metadata.video_id,
        video_title: metadata.video_title,
        video_series: metadata.video_series,
        video_stream_type: metadata.video_stream_type,
      })
      if (hlsInstance && HlsConstructor) {
        videoEl.mux.addHLSJS?.({ hlsjs: hlsInstance, Hls: HlsConstructor })
      }
      return true
    }

    sdk.monitor(videoEl, {
      debug: false,
      disableCookies: true,
      respectDoNotTrack: true,
      ...(hlsInstance && HlsConstructor
        ? { hlsjs: hlsInstance, Hls: HlsConstructor }
        : {}),
      data: metadata,
    })

    return true
  } catch {
    // Analytics must never block or disrupt video playback.
    return false
  }
}

export function detachMuxHls(videoEl: VideoTarget): void {
  if (!videoEl?.mux || videoEl.mux.deleted) return
  try {
    videoEl.mux.removeHLSJS?.()
  } catch {
    // Ignore cleanup errors
  }
}

export function destroyMuxMonitor(videoEl: VideoTarget): void {
  if (!videoEl?.mux || videoEl.mux.deleted) return
  try {
    videoEl.mux.destroy?.()
  } catch {
    // Ignore cleanup errors
  }
}
