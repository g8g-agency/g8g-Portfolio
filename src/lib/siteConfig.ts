const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

export const SITE_URL =
  rawSiteUrl && rawSiteUrl.length > 0
    ? rawSiteUrl.replace(/\/+$/, '')
    : 'https://www.g8g.agency'

export const CONTACT_EMAIL = 'harsh.raj@g8g.agency'
