import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getMuxClient } from '@/lib/mux/client'
import { createMuxUploadSession } from '@/lib/mux/uploadService'
import { SITE_URL } from '@/lib/siteConfig'

export async function POST(req: NextRequest) {
  let rawInput: unknown
  try {
    rawInput = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })

  const corsOrigin = req.headers.get('origin') || SITE_URL

  const result = await createMuxUploadSession({
    user: user as { id: string | number; role?: string | null } | null,
    rawInput,
    corsOrigin,
    payload: payload as unknown as Parameters<typeof createMuxUploadSession>[0]['payload'],
    getMux: getMuxClient,
  })

  return NextResponse.json(result.body, { status: result.status })
}
