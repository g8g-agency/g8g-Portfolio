import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getMuxClient, MuxConfigError } from '@/lib/mux/client'

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })

  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 })
  }

  if ((user as { role?: string }).role !== 'admin') {
    return NextResponse.json(
      { error: 'Only administrators can delete remote Mux assets.' },
      { status: 403 },
    )
  }

  let body: { confirm?: boolean } = {}
  try {
    body = (await req.json()) as { confirm?: boolean }
  } catch {
    // Missing body falls through to confirmation check
  }

  if (body.confirm !== true) {
    return NextResponse.json(
      { error: 'Explicit confirmation ({ "confirm": true }) is required to delete a Mux asset.' },
      { status: 400 },
    )
  }

  const video = await payload.findByID({
    collection: 'videos',
    id,
    overrideAccess: true,
  })

  if (!video) {
    return NextResponse.json({ error: 'Video record not found.' }, { status: 404 })
  }

  if (!video.muxAssetId) {
    return NextResponse.json(
      { error: 'No Mux asset ID is associated with this video.' },
      { status: 400 },
    )
  }

  try {
    const mux = getMuxClient()
    await mux.video.assets.delete(video.muxAssetId)
  } catch (err) {
    if (err instanceof MuxConfigError) {
      return NextResponse.json({ error: 'Mux API credentials are not configured.' }, { status: 503 })
    }
    return NextResponse.json({ error: 'Failed to delete Mux asset.' }, { status: 502 })
  }

  await payload.update({
    collection: 'videos',
    id,
    data: {
      muxAssetId: null,
      muxPlaybackId: null,
      thumbnailUrl: null,
      status: 'draft',
    },
    overrideAccess: true,
  })

  return NextResponse.json({ deleted: true, videoId: id }, { status: 200 })
}
