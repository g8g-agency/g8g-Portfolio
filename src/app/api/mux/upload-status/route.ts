import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { markUploadProcessing } from '@/lib/mux/uploadService'

export async function POST(req: NextRequest) {
  let body: { videoId?: string | number }
  try {
    body = (await req.json()) as { videoId?: string | number }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  if (!body.videoId) {
    return NextResponse.json({ error: 'videoId is required.' }, { status: 400 })
  }

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })

  const result = await markUploadProcessing({
    user: user as { id: string | number; role?: string | null } | null,
    videoId: body.videoId,
    payload: payload as unknown as Parameters<typeof markUploadProcessing>[0]['payload'],
  })

  return NextResponse.json(result.body, { status: result.status })
}
