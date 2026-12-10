import React from 'react'
import { extractTocFromLexical } from '@/lib/cms/blogToc'
import {
  BlogEditorialBlock,
  LexicalUploadFigure,
  type MediaAssetLike,
} from './BlogEditorialBlocks'

interface LexicalNode {
  type?: string
  tag?: string
  text?: string
  format?: number
  listType?: 'bullet' | 'number' | 'check'
  url?: string
  value?: MediaAssetLike | null
  headerState?: number
  fields?: {
    url?: string
    newTab?: boolean
    caption?: string | null
    blockType?: string
    [key: string]: unknown
  }
  children?: LexicalNode[]
}

function renderTextNode(node: LexicalNode, key: string): React.ReactNode {
  let content: React.ReactNode = node.text ?? ''
  const fmt = typeof node.format === 'number' ? node.format : 0
  if (fmt & 16) {
    content = (
      <code className="px-1.5 py-0.5 rounded bg-[#F4F4F6] text-[13px] font-mono text-[#111111]">
        {content}
      </code>
    )
  }
  if (fmt & 1) content = <strong className="font-semibold text-[#111111]">{content}</strong>
  if (fmt & 2) content = <em>{content}</em>
  if (fmt & 8) content = <u>{content}</u>
  return <React.Fragment key={key}>{content}</React.Fragment>
}

function renderInlineChildren(children?: LexicalNode[], prefix = 'n'): React.ReactNode {
  if (!Array.isArray(children)) return null
  return children.map((child, idx) => {
    const key = `${prefix}-${idx}`
    if (child.type === 'text') {
      return renderTextNode(child, key)
    }
    if (child.type === 'linebreak') {
      return <br key={key} />
    }
    if (child.type === 'link' || child.type === 'autolink') {
      const href = child.fields?.url || child.url || '#'
      const isExternal = href.startsWith('http')
      return (
        <a
          key={key}
          href={href}
          target={isExternal || child.fields?.newTab ? '_blank' : undefined}
          rel={isExternal || child.fields?.newTab ? 'noopener noreferrer' : undefined}
          className="underline decoration-[#D1D5DB] underline-offset-4 hover:decoration-[#111111] text-[#111111]"
        >
          {renderInlineChildren(child.children, key)}
        </a>
      )
    }
    if (Array.isArray(child.children)) {
      return <React.Fragment key={key}>{renderInlineChildren(child.children, key)}</React.Fragment>
    }
    return null
  })
}

export function BlogRichText({ content }: { content: unknown }) {
  const root =
    content && typeof content === 'object' && 'root' in content
      ? (content as { root?: { children?: LexicalNode[] } }).root
      : null

  const blocks = Array.isArray(root?.children) ? root.children : []
  if (blocks.length === 0) return null

  const { headingIdByBlockIndex } = extractTocFromLexical(content)

  return (
    <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.7] text-[#4A4A52]">
      {blocks.map((node, idx) => {
        const key = `block-${idx}`

        if (node.type === 'heading') {
          const headingId = headingIdByBlockIndex[idx]
          const Tag =
            node.tag === 'h3' || node.tag === 'h4'
              ? node.tag
              : 'h2'
          if (Tag === 'h2') {
            return (
              <h2
                key={key}
                id={headingId}
                className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-[1.25] text-[#111111] pt-4 scroll-mt-24 sm:scroll-mt-28"
              >
                {renderInlineChildren(node.children, key)}
              </h2>
            )
          }
          return (
            <h3
              key={key}
              id={headingId}
              className="font-display text-lg font-semibold tracking-[-0.015em] leading-[1.3] text-[#111111] pt-3 scroll-mt-24 sm:scroll-mt-28"
            >
              {renderInlineChildren(node.children, key)}
            </h3>
          )
        }

        if (node.type === 'list') {
          const ListTag = node.listType === 'number' ? 'ol' : 'ul'
          return (
            <ListTag
              key={key}
              className={`pl-5 space-y-2 ${
                node.listType === 'number' ? 'list-decimal' : 'list-disc'
              }`}
            >
              {(node.children || []).map((item, liIdx) => (
                <li key={`${key}-li-${liIdx}`}>{renderInlineChildren(item.children, `${key}-${liIdx}`)}</li>
              ))}
            </ListTag>
          )
        }

        if (node.type === 'quote') {
          return (
            <blockquote
              key={key}
              className="border-l-2 border-[#111111] pl-4 italic text-[#111111]/85 my-6"
            >
              {renderInlineChildren(node.children, key)}
            </blockquote>
          )
        }

        if (node.type === 'horizontalrule') {
          return <hr key={key} className="border-t border-[#E5E7EB] my-8" />
        }

        if (node.type === 'upload') {
          return <LexicalUploadFigure key={key} value={node.value} fields={node.fields} />
        }

        if (node.type === 'block') {
          return <BlogEditorialBlock key={key} fields={node.fields} />
        }

        if (node.type === 'table') {
          const rows = Array.isArray(node.children) ? node.children : []
          return (
            <div
              key={key}
              className="my-7 overflow-x-auto rounded-2xl border border-[#E9E6EB] bg-white"
            >
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <tbody className="divide-y divide-[#E9E6EB]">
                  {rows.map((row, rIdx) => {
                    const cells = Array.isArray(row.children) ? row.children : []
                    const isHeaderRow = rIdx === 0 && cells.some((c) => (c.headerState ?? 0) > 0)
                    return (
                      <tr key={`${key}-r-${rIdx}`} className={isHeaderRow ? 'bg-[#FAFAFA]' : ''}>
                        {cells.map((cell, cIdx) => {
                          const isHeader = (cell.headerState ?? 0) > 0
                          const CellTag = isHeader ? 'th' : 'td'
                          return (
                            <CellTag
                              key={`${key}-r-${rIdx}-c-${cIdx}`}
                              className={`py-2.5 px-3.5 align-top ${
                                isHeader
                                  ? 'font-display font-semibold text-[#111111]'
                                  : 'text-[#4A4A52]'
                              }`}
                            >
                              {renderInlineChildren(cell.children, `${key}-${rIdx}-${cIdx}`)}
                            </CellTag>
                          )
                        })}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )
        }

        return <p key={key}>{renderInlineChildren(node.children, key)}</p>
      })}
    </div>
  )
}
