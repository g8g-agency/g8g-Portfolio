import fs from 'fs'
import path from 'path'
import pg from 'pg'
import { getMuxClient } from '../src/lib/mux/client'

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/)
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)$/)
    if (!match) continue
    const key = match[1]
    const value = match[2].trim().replace(/^["']|["']$/g, '')
    if (!process.env[key]) {
      process.env[key] = value
    }
  }
}

interface VideoTarget {
  fileName: string
  videoTitle: string
  alt: string
  projectSlug?: string // undefined for homepage hero Portfolio.mp4
}

const TARGETS: VideoTarget[] = [
  {
    fileName: 'Giordano.mp4',
    videoTitle: 'Giordano',
    alt: 'Giordano commercial video',
    projectSlug: 'giordano',
  },
  {
    fileName: 'welcome hotel by itc.mp4',
    videoTitle: 'Welcome Hotel by ITC',
    alt: 'Welcome Hotel by ITC video',
    projectSlug: 'welcome-hotel-by-itc',
  },
  {
    fileName: 'Real estate.mp4',
    videoTitle: 'Real Estate',
    alt: 'Real Estate showcase video',
    projectSlug: 'real-estate',
  },
  {
    fileName: 'makeyourtrip.mp4',
    videoTitle: 'MakeMyTrip',
    alt: 'MakeMyTrip campaign video',
    projectSlug: 'makemytrip',
  },
  {
    fileName: 'Nishkar.mp4',
    videoTitle: 'Nishkar',
    alt: 'Nishkar project video',
    projectSlug: 'nishkar',
  },
  {
    fileName: 'Portfolio.mp4',
    videoTitle: 'G8G Media Homepage Hero Showreel',
    alt: 'G8G Media Creative Showcase Reel',
  },
  {
    fileName: 'the shawarma factory.mp4',
    videoTitle: 'The Shawarma Factory',
    alt: 'The Shawarma Factory video',
    projectSlug: 'the-shawarma-factory',
  },
]

function formatDuration(seconds?: number | null): string | null {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0) return null
  const mins = Math.floor(seconds / 60)
  const secs = Math.round(seconds % 60)
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`
}

function mapAspect(aspectRatio?: string | null): '16/9' | '4/3' | '9/16' {
  if (!aspectRatio) return '16/9'
  const parts = aspectRatio.split(':').map(Number)
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    const ratio = parts[0] / parts[1]
    if (ratio < 0.85) return '9/16'
    if (ratio < 1.5) return '4/3'
  }
  return '16/9'
}

async function streamFileToSignedUrl(filePath: string, uploadUrl: string, sizeBytes: number) {
  const stream = fs.createReadStream(filePath)
  const res = await fetch(uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': 'video/mp4',
      'Content-Length': String(sizeBytes),
    },
    body: stream as unknown as BodyInit,
    // @ts-expect-error Node fetch requires duplex for ReadableStream body
    duplex: 'half',
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Direct upload HTTP ${res.status}: ${text.slice(0, 200)}`)
  }
}

async function waitForMuxAssetReady(mux: ReturnType<typeof getMuxClient>, uploadId: string) {
  let assetId: string | undefined
  for (let i = 0; i < 120; i++) {
    const upload = await mux.video.uploads.retrieve(uploadId)
    if (upload.asset_id) {
      assetId = upload.asset_id
      break
    }
    if (upload.status === 'errored' || upload.status === 'cancelled' || upload.status === 'timed_out') {
      throw new Error(`Mux upload ${uploadId} ended with status ${upload.status}`)
    }
    await new Promise((r) => setTimeout(r, 3000))
  }

  if (!assetId) {
    throw new Error(`Timed out waiting for asset_id on upload ${uploadId}`)
  }

  for (let i = 0; i < 120; i++) {
    const asset = await mux.video.assets.retrieve(assetId)
    if (asset.status === 'ready') {
      return asset
    }
    if (asset.status === 'errored') {
      const msg = asset.errors?.messages?.[0] || 'Mux asset processing errored'
      throw new Error(msg)
    }
    await new Promise((r) => setTimeout(r, 4000))
  }

  throw new Error(`Timed out waiting for Mux asset ${assetId} to become ready`)
}

async function main() {
  loadEnvLocal()
  const mux = getMuxClient()
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })

  const results: Array<Record<string, unknown>> = []

  try {
    for (const target of TARGETS) {
      const filePath = path.resolve(process.cwd(), 'video-assets', target.fileName)
      if (!fs.existsSync(filePath)) {
        throw new Error(`Missing source file: ${target.fileName}`)
      }
      const stat = fs.statSync(filePath)
      const sizeMb = Number((stat.size / (1024 * 1024)).toFixed(2))

      // Check existing video record by title
      const existingRes = await pool.query(
        'SELECT id, title, status, mux_upload_id, mux_asset_id, mux_playback_id, duration, aspect_ratio FROM videos WHERE title = $1 ORDER BY id DESC LIMIT 1',
        [target.videoTitle],
      )
      let videoRow = existingRes.rows[0]

      if (videoRow && videoRow.status === 'ready' && videoRow.mux_playback_id) {
        console.log(`[SKIP] "${target.videoTitle}" already ready (videoId=${videoRow.id}, playbackId=${videoRow.mux_playback_id})`)
      } else {
        if (!videoRow) {
          const ins = await pool.query(
            'INSERT INTO videos (title, alt, status) VALUES ($1, $2, $3) RETURNING id, status',
            [target.videoTitle, target.alt, 'draft'],
          )
          videoRow = ins.rows[0]
        }

        const videoId = videoRow.id
        console.log(`[UPLOAD] Creating Mux Direct Upload for "${target.videoTitle}" (${sizeMb} MB, videoId=${videoId})...`)

        const upload = await mux.video.uploads.create({
          cors_origin: 'https://www.g8g.agency',
          new_asset_settings: {
            playback_policies: ['public'],
            passthrough: JSON.stringify({ videoId: String(videoId) }),
          },
        })

        if (!upload.url) {
          throw new Error(`Mux did not return upload URL for ${target.videoTitle}`)
        }

        await pool.query(
          'UPDATE videos SET mux_upload_id = $1, status = $2, error_message = NULL, updated_at = NOW() WHERE id = $3',
          [upload.id, 'uploading', videoId],
        )

        console.log(`[STREAM] Streaming ${target.fileName} (${sizeMb} MB) directly to Mux...`)
        await streamFileToSignedUrl(filePath, upload.url, stat.size)

        await pool.query(
          'UPDATE videos SET status = $1, updated_at = NOW() WHERE id = $2',
          ['processing', videoId],
        )

        console.log(`[POLL] Waiting for Mux to finish processing "${target.videoTitle}"...`)
        const asset = await waitForMuxAssetReady(mux, upload.id)

        const pb =
          (asset.playback_ids || []).find((p) => p.policy === 'public' && p.id) ||
          (asset.playback_ids || [])[0]
        if (!pb?.id) {
          throw new Error(`No playback ID returned for asset ${asset.id}`)
        }

        const thumb = `https://image.mux.com/${pb.id}/thumbnail.webp?time=2&width=1920&height=1080&fit_mode=smartcrop`

        const upd = await pool.query(
          'UPDATE videos SET status = $1, mux_asset_id = $2, mux_playback_id = $3, duration = $4, aspect_ratio = $5, thumbnail_url = $6, error_message = NULL, updated_at = NOW() WHERE id = $7 RETURNING id, title, status, mux_asset_id, mux_playback_id, duration, aspect_ratio, thumbnail_url',
          [
            'ready',
            asset.id,
            pb.id,
            asset.duration ?? null,
            asset.aspect_ratio ?? null,
            thumb,
            videoId,
          ],
        )
        videoRow = upd.rows[0]
        console.log(`[READY] "${target.videoTitle}" -> videoId=${videoRow.id}, playbackId=${videoRow.mux_playback_id}, duration=${videoRow.duration}s`)
      }

      // Connect to matching draft project if applicable (never publish automatically)
      if (target.projectSlug) {
        const formattedDuration = formatDuration(
          videoRow.duration !== null ? Number(videoRow.duration) : null,
        )
        const aspect = mapAspect(videoRow.aspect_ratio)
        await pool.query(
          'UPDATE projects SET featured_video_id = $1, duration = COALESCE(duration, $2), aspect = $3, media_alt_text = COALESCE(media_alt_text, $4), updated_at = NOW() WHERE slug = $5',
          [videoRow.id, formattedDuration, aspect, target.alt, target.projectSlug],
        )
        console.log(`[LINKED] Project "${target.projectSlug}" <- videoId=${videoRow.id} (status kept as draft)`)
      }

      results.push({
        fileName: target.fileName,
        sizeMb,
        videoId: videoRow.id,
        videoTitle: target.videoTitle,
        projectSlug: target.projectSlug || 'HERO (ShowcaseHero.tsx)',
        status: videoRow.status,
        muxPlaybackId: videoRow.mux_playback_id,
        duration: videoRow.duration,
        aspectRatio: videoRow.aspect_ratio,
      })
    }

    console.log('\n=== SUMMARY ===')
    console.log(JSON.stringify(results, null, 2))
  } finally {
    await pool.end()
  }
}

main().catch((err) => {
  console.error('Upload failed:', err)
  process.exit(1)
})
