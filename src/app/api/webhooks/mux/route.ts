import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getMuxClient, getMuxWebhookSecret } from '@/lib/mux/client'
import { processMuxWebhook } from '@/lib/mux/webhookService'

export async function POST(req: NextRequest) {
  const rawBody = await req.text()
  const headers: Record<string, string | undefined> = {
    'mux-signature': req.headers.get('mux-signature') ?? undefined,
  }

  const payload = await getPayload({ config })

  const result = await processMuxWebhook({
    rawBody,
    headers,
    payload: payload as unknown as Parameters<typeof processMuxWebhook>[0]['payload'],
    getMux: getMuxClient as unknown as Parameters<typeof processMuxWebhook>[0]['getMux'],
    getWebhookSecret: getMuxWebhookSecret,
    onRevalidate: () => {
      try {
        revalidatePath('/')
        revalidatePath('/work')
      } catch {
        // Ignore if called outside Next.js request context
      }
    },
  })

  return NextResponse.json(result.body, { status: result.status })
}
