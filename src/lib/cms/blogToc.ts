export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

export interface TocSection {
  id: string
  text: string
  level: 2 | 3
  children: TocHeading[]
}

interface LexicalNodeLike {
  type?: string
  tag?: string
  text?: string
  children?: LexicalNodeLike[]
}

function extractPlainText(node: LexicalNodeLike): string {
  if (typeof node.text === 'string') return node.text
  if (!Array.isArray(node.children)) return ''
  return node.children.map(extractPlainText).join('')
}

/**
 * Generates a URL-safe slug from heading text.
 */
export function slugifyHeading(text: string): string {
  const slug = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug || 'section'
}

/**
 * Extracts H2 and H3 headings from Payload Lexical JSON, guaranteeing unique,
 * deterministic anchor IDs and a nested H2 -> H3 hierarchy.
 * Returns both the flat list (matching block render order) and nested sections.
 */
export function extractTocFromLexical(content: unknown): {
  headings: TocHeading[]
  sections: TocSection[]
  headingIdByBlockIndex: Record<number, string>
} {
  const root =
    content && typeof content === 'object' && 'root' in content
      ? (content as { root?: { children?: LexicalNodeLike[] } }).root
      : null

  const blocks = Array.isArray(root?.children) ? root.children : []
  const headings: TocHeading[] = []
  const sections: TocSection[] = []
  const headingIdByBlockIndex: Record<number, string> = {}
  const usedCounts = new Map<string, number>()

  let currentH2: TocSection | null = null

  blocks.forEach((node, blockIndex) => {
    if (!node || node.type !== 'heading') return
    if (node.tag !== 'h2' && node.tag !== 'h3') return

    const text = extractPlainText(node).trim()
    if (!text) return

    const base = slugifyHeading(text)
    const count = (usedCounts.get(base) ?? 0) + 1
    usedCounts.set(base, count)
    const id = count === 1 ? base : `${base}-${count}`

    const level: 2 | 3 = node.tag === 'h3' ? 3 : 2
    const entry: TocHeading = { id, text, level }
    headings.push(entry)
    headingIdByBlockIndex[blockIndex] = id

    if (level === 2) {
      currentH2 = { id, text, level: 2, children: [] }
      sections.push(currentH2)
    } else if (currentH2) {
      currentH2.children.push(entry)
    } else {
      sections.push({ id, text, level: 3, children: [] })
    }
  })

  return { headings, sections, headingIdByBlockIndex }
}
