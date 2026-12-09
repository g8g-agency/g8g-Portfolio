const LOCAL_BLOG_IMAGE_RE = /^\/images\/blog\/[a-zA-Z0-9/_-]+\.(webp|png|jpe?g|avif)$/i
const PAYLOAD_MEDIA_FILE_RE = /^\/api\/media\/file\/[a-zA-Z0-9._~%+-]+$/i
const VERCEL_BLOB_URL_RE =
  /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/[a-zA-Z0-9/_.-]+\.(webp|png|jpe?g|avif)$/i
const MUX_IMAGE_URL_RE =
  /^https:\/\/image\.mux\.com\/[A-Za-z0-9_-]+\/(thumbnail|animated)\.(webp|jpe?g|png|gif)(\?[A-Za-z0-9_=&%.-]+)?$/i

/**
 * Validates that a blog image path is a safe repo-hosted `/images/blog/...` asset,
 * a Payload Media upload (`/api/media/file/...` or Vercel Blob URL),
 * or a valid Mux image URL (`https://image.mux.com/<playbackId>/thumbnail.webp...`).
 * Rejects arbitrary external URLs, protocol-relative URLs, and path traversal.
 */
export function isValidBlogImagePath(value: unknown): boolean {
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) return false
  if (trimmed.startsWith('//')) return false
  return (
    LOCAL_BLOG_IMAGE_RE.test(trimmed) ||
    PAYLOAD_MEDIA_FILE_RE.test(trimmed) ||
    VERCEL_BLOB_URL_RE.test(trimmed) ||
    MUX_IMAGE_URL_RE.test(trimmed)
  )
}

function collectLexicalText(node: unknown, out: string[]): void {
  if (!node || typeof node !== 'object') return
  const record = node as Record<string, unknown>
  if (typeof record.text === 'string' && record.text.trim().length > 0) {
    out.push(record.text)
  }
  if (Array.isArray(record.children)) {
    for (const child of record.children) {
      collectLexicalText(child, out)
    }
  }
  if (record.root && typeof record.root === 'object') {
    collectLexicalText(record.root, out)
  }
}

/**
 * Safely computes reading time in minutes from Payload Lexical rich-text JSON,
 * respecting any positive manual override supplied by an editor.
 */
export function calculateReadingTimeFromLexical(
  content: unknown,
  manualMinutes?: number | null,
): number {
  if (typeof manualMinutes === 'number' && Number.isFinite(manualMinutes) && manualMinutes > 0) {
    return Math.ceil(manualMinutes)
  }

  const chunks: string[] = []
  collectLexicalText(content, chunks)
  const words = chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

  if (words === 0) return 1
  return Math.max(1, Math.ceil(words / 200))
}

export function normalizeBlogSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
