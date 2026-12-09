import { draftMode } from 'next/headers'
import { NextResponse } from 'next/server'

function getSafeRedirectPath(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
    return '/'
  }
  return raw
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const redirectTo = getSafeRedirectPath(url.searchParams.get('redirect'))

  const draft = await draftMode()
  draft.disable()

  return NextResponse.redirect(new URL(redirectTo, url.origin))
}
