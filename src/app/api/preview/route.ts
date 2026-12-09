import { draftMode } from 'next/headers'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

function getSafeRedirectPath(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
    return '/work'
  }
  return raw
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const secret = url.searchParams.get('secret')
  const redirectTo = getSafeRedirectPath(url.searchParams.get('redirect'))

  const expectedSecret = process.env.PREVIEW_SECRET || process.env.PAYLOAD_SECRET
  let authorized = Boolean(expectedSecret && secret && secret === expectedSecret)

  if (!authorized) {
    try {
      const payload = await getPayload({ config })
      const auth = await payload.auth({ headers: request.headers })
      const role = (auth.user as { role?: string } | null | undefined)?.role
      if (role === 'admin' || role === 'editor') {
        authorized = true
      }
    } catch {
      authorized = false
    }
  }

  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized preview request' }, { status: 401 })
  }

  const draft = await draftMode()
  draft.enable()

  return NextResponse.redirect(new URL(redirectTo, url.origin))
}
