import React from 'react'

export interface MediaAssetLike {
  url?: string | null
  alt?: string | null
  caption?: string | null
  width?: number | null
  height?: number | null
  sizes?: {
    card?: { url?: string | null; width?: number | null; height?: number | null }
  }
}

export interface EditorialChartPoint {
  label: string
  value: number
  secondaryValue?: number | null
  note?: string | null
}

const CHART_COLORS = ['#FF2E79', '#EE82FB', '#FF8A7A', '#111111', '#62616A', '#9CA3AF']

function IllustrativeBadge({ label = 'Illustrative Example' }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#FDF2FA] border border-[#EE82FB]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF2E79]">
      {label}
    </span>
  )
}

export function LexicalUploadFigure({
  value,
  fields,
}: {
  value?: MediaAssetLike | null
  fields?: { caption?: string | null }
}) {
  if (!value || typeof value !== 'object') return null
  const src = value.sizes?.card?.url || value.url
  if (!src) return null

  const alt = (value.alt && value.alt.trim()) || 'G8G Journal editorial visual'
  const caption = fields?.caption || value.caption

  return (
    <figure className="my-7">
      <div className="overflow-hidden rounded-2xl border border-[#E9E6EB] bg-[#FAFAFA]">
        <img
          src={src}
          alt={alt}
          width={value.sizes?.card?.width || value.width || 960}
          height={value.sizes?.card?.height || value.height || 540}
          loading="lazy"
          className="w-full h-auto object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#62616A] text-center leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

function EditorialImageBlockView({ fields }: { fields: Record<string, unknown> }) {
  const image = fields.image as MediaAssetLike | undefined
  if (!image || typeof image !== 'object') return null
  const src = image.sizes?.card?.url || image.url
  if (!src) return null

  const alt =
    (typeof fields.altOverride === 'string' && fields.altOverride.trim()) ||
    (image.alt && image.alt.trim()) ||
    'G8G Journal editorial image'
  const caption = typeof fields.caption === 'string' ? fields.caption : image.caption
  const aspect = typeof fields.aspect === 'string' ? fields.aspect : '16/9'
  const isIllustrative = Boolean(fields.isIllustrative)

  const aspectClass =
    aspect === '4/3' ? 'aspect-[4/3]' : aspect === 'natural' ? '' : 'aspect-[16/9]'

  return (
    <figure className="my-7">
      <div
        className={`overflow-hidden rounded-2xl border border-[#E9E6EB] bg-[#FAFAFA] ${aspectClass}`}
      >
        <img
          src={src}
          alt={alt}
          width={image.sizes?.card?.width || image.width || 960}
          height={image.sizes?.card?.height || image.height || 540}
          loading="lazy"
          className={`w-full ${aspectClass ? 'h-full object-cover' : 'h-auto object-contain'}`}
        />
      </div>
      {(caption || isIllustrative) && (
        <figcaption className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs text-[#62616A]">
          {isIllustrative && <IllustrativeBadge />}
          {caption && <span>{caption}</span>}
        </figcaption>
      )}
    </figure>
  )
}

function ComparisonTableBlockView({ fields }: { fields: Record<string, unknown> }) {
  const title = typeof fields.title === 'string' ? fields.title : ''
  const subtitle = typeof fields.subtitle === 'string' ? fields.subtitle : ''
  const caption = typeof fields.caption === 'string' ? fields.caption : ''
  const isIllustrative = Boolean(fields.isIllustrative)
  const columns = Array.isArray(fields.columns)
    ? (fields.columns as Array<{ header?: string }>).map((c) => c.header || '')
    : []
  const rows = Array.isArray(fields.rows)
    ? (fields.rows as Array<{ cells?: Array<{ value?: string }> }>)
    : []

  if (columns.length === 0 || rows.length === 0) return null

  return (
    <figure className="my-8 rounded-2xl border border-[#E9E6EB] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          {title && (
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#111111]">
              {title}
            </h3>
          )}
          {subtitle && <p className="mt-1 text-xs text-[#62616A]">{subtitle}</p>}
        </div>
        {isIllustrative && <IllustrativeBadge />}
      </div>

      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[#E9E6EB] bg-[#FAFAFA]">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  scope="col"
                  className="py-2.5 px-3 font-display font-semibold text-[#111111] whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9E6EB]">
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-[#FAFAFA]/60">
                {(row.cells || []).map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`py-2.5 px-3 align-top leading-relaxed ${
                      cIdx === 0 ? 'font-medium text-[#111111]' : 'text-[#4A4A52]'
                    }`}
                  >
                    {cell.value || ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {caption && (
        <figcaption className="mt-3 pt-3 border-t border-[#E9E6EB] text-xs text-[#62616A]">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

function EditorialChartBlockView({ fields }: { fields: Record<string, unknown> }) {
  const title = typeof fields.title === 'string' ? fields.title : 'Chart'
  const chartType = typeof fields.chartType === 'string' ? fields.chartType : 'bar'
  const unit = typeof fields.unit === 'string' ? fields.unit : ''
  const isIllustrative = Boolean(fields.isIllustrative)
  const source = typeof fields.source === 'string' ? fields.source : ''
  const explanation = typeof fields.explanation === 'string' ? fields.explanation : ''
  const primaryLabel =
    typeof fields.primarySeriesLabel === 'string' ? fields.primarySeriesLabel : 'Primary'
  const secondaryLabel =
    typeof fields.secondarySeriesLabel === 'string' ? fields.secondarySeriesLabel : 'Baseline'

  const points = Array.isArray(fields.dataPoints)
    ? (fields.dataPoints as EditorialChartPoint[]).filter(
        (p) => p && typeof p.label === 'string' && typeof p.value === 'number',
      )
    : []

  if (points.length === 0) return null

  const maxVal = Math.max(
    1,
    ...points.flatMap((p) => [p.value, typeof p.secondaryValue === 'number' ? p.secondaryValue : 0]),
  )
  const totalVal = Math.max(
    1,
    points.reduce((sum, p) => sum + Math.max(0, p.value), 0),
  )

  return (
    <figure
      className="my-8 rounded-2xl border border-[#E9E6EB] bg-white p-5 sm:p-6"
      aria-label={title}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <h3 className="font-display text-base sm:text-lg font-semibold text-[#111111]">
          {title}
        </h3>
        {isIllustrative && <IllustrativeBadge />}
      </div>

      {chartType === 'bar' && (
        <div className="space-y-3.5" role="img" aria-label={`${title}: ${explanation}`}>
          {points.map((pt, idx) => {
            const pct = Math.max(4, Math.round((pt.value / maxVal) * 100))
            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-medium text-[#111111]">{pt.label}</span>
                  <span className="font-display font-semibold text-[#111111] tabular-nums">
                    {pt.value}
                    {unit}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#F3F4F6] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: CHART_COLORS[idx % CHART_COLORS.length],
                    }}
                  />
                </div>
                {pt.note && <p className="text-[11px] text-[#62616A]">{pt.note}</p>}
              </div>
            )
          })}
        </div>
      )}

      {chartType === 'comparison' && (
        <div className="space-y-4" role="img" aria-label={`${title}: ${explanation}`}>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#62616A]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF2E79]" aria-hidden="true" />
              {primaryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#111111]" aria-hidden="true" />
              {secondaryLabel}
            </span>
          </div>
          {points.map((pt, idx) => {
            const pct1 = Math.max(4, Math.round((pt.value / maxVal) * 100))
            const sec = typeof pt.secondaryValue === 'number' ? pt.secondaryValue : 0
            const pct2 = Math.max(4, Math.round((sec / maxVal) * 100))
            return (
              <div key={idx} className="space-y-1.5">
                <span className="text-xs sm:text-sm font-medium text-[#111111]">{pt.label}</span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 rounded-full bg-[#F3F4F6] overflow-hidden">
                      <div className="h-full rounded-full bg-[#FF2E79]" style={{ width: `${pct1}%` }} />
                    </div>
                    <span className="w-14 text-right text-xs font-semibold tabular-nums text-[#111111]">
                      {pt.value}
                      {unit}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 rounded-full bg-[#F3F4F6] overflow-hidden">
                      <div className="h-full rounded-full bg-[#111111]" style={{ width: `${pct2}%` }} />
                    </div>
                    <span className="w-14 text-right text-xs font-medium tabular-nums text-[#62616A]">
                      {sec}
                      {unit}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {chartType === 'line' && (
        <div className="w-full" role="img" aria-label={`${title}: ${explanation}`}>
          <svg
            viewBox="0 0 560 190"
            className="w-full h-auto overflow-visible"
            aria-hidden="true"
          >
            {[0, 0.5, 1].map((t, i) => {
              const y = 20 + t * 120
              return (
                <line
                  key={i}
                  x1={30}
                  y1={y}
                  x2={530}
                  y2={y}
                  stroke="#E9E6EB"
                  strokeDasharray="3 3"
                />
              )
            })}
            <polyline
              fill="none"
              stroke="#FF2E79"
              strokeWidth={3}
              strokeLinejoin="round"
              strokeLinecap="round"
              points={points
                .map((pt, idx) => {
                  const x =
                    points.length === 1
                      ? 280
                      : 40 + (idx / (points.length - 1)) * 480
                  const y = 140 - (pt.value / maxVal) * 115
                  return `${x},${y}`
                })
                .join(' ')}
            />
            {points.map((pt, idx) => {
              const x =
                points.length === 1 ? 280 : 40 + (idx / (points.length - 1)) * 480
              const y = 140 - (pt.value / maxVal) * 115
              return (
                <g key={idx}>
                  <circle cx={x} cy={y} r={5} fill="#FFFFFF" stroke="#FF2E79" strokeWidth={2.5} />
                  <text
                    x={x}
                    y={y - 10}
                    textAnchor="middle"
                    className="fill-[#111111] text-[11px] font-semibold"
                  >
                    {pt.value}
                    {unit}
                  </text>
                  <text
                    x={x}
                    y={168}
                    textAnchor="middle"
                    className="fill-[#62616A] text-[11px]"
                  >
                    {pt.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      )}

      {chartType === 'pie' && (
        <div
          className="flex flex-col sm:flex-row items-center gap-6"
          role="img"
          aria-label={`${title}: ${explanation}`}
        >
          <svg viewBox="0 0 120 120" className="w-36 h-36 shrink-0" aria-hidden="true">
            {(() => {
              let offset = 0
              const radius = 42
              const circumference = 2 * Math.PI * radius
              return points.map((pt, idx) => {
                const fraction = Math.max(0, pt.value) / totalVal
                const dash = fraction * circumference
                const currentOffset = offset
                offset += dash
                return (
                  <circle
                    key={idx}
                    cx={60}
                    cy={60}
                    r={radius}
                    fill="transparent"
                    stroke={CHART_COLORS[idx % CHART_COLORS.length]}
                    strokeWidth={20}
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    strokeDashoffset={-currentOffset}
                    transform="rotate(-90 60 60)"
                  />
                )
              })
            })()}
          </svg>
          <ul className="flex-1 w-full space-y-2 text-xs sm:text-sm">
            {points.map((pt, idx) => {
              const pct = Math.round((Math.max(0, pt.value) / totalVal) * 100)
              return (
                <li key={idx} className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#111111] font-medium">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                      aria-hidden="true"
                    />
                    {pt.label}
                  </span>
                  <span className="font-display font-semibold tabular-nums text-[#111111]">
                    {pt.value}
                    {unit} ({pct}%)
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {(explanation || source) && (
        <figcaption className="mt-4 pt-3.5 border-t border-[#E9E6EB] space-y-1 text-xs text-[#62616A] leading-relaxed">
          {explanation && <p>{explanation}</p>}
          {source && <p className="text-[11px] text-[#8E8D96]">Source: {source}</p>}
        </figcaption>
      )}
    </figure>
  )
}

function ProcessDiagramBlockView({ fields }: { fields: Record<string, unknown> }) {
  const title = typeof fields.title === 'string' ? fields.title : ''
  const subtitle = typeof fields.subtitle === 'string' ? fields.subtitle : ''
  const caption = typeof fields.caption === 'string' ? fields.caption : ''
  const steps = Array.isArray(fields.steps)
    ? (fields.steps as Array<{ stepNumber?: string; title?: string; description?: string }>)
    : []

  if (steps.length === 0) return null

  return (
    <figure className="my-8 rounded-2xl border border-[#E9E6EB] bg-[#FAFAFA] p-5 sm:p-6">
      {title && (
        <h3 className="font-display text-base sm:text-lg font-semibold text-[#111111]">
          {title}
        </h3>
      )}
      {subtitle && <p className="mt-1 text-xs text-[#62616A]">{subtitle}</p>}

      <ol className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {steps.map((step, idx) => (
          <li
            key={idx}
            className="rounded-xl bg-white border border-[#E9E6EB] p-4 flex flex-col gap-1.5"
          >
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF2E79]">
              {step.stepNumber || `0${idx + 1}`}
            </span>
            <p className="font-display text-sm font-semibold text-[#111111]">{step.title}</p>
            <p className="text-xs text-[#62616A] leading-relaxed">{step.description}</p>
          </li>
        ))}
      </ol>

      {caption && (
        <figcaption className="mt-3 text-xs text-[#62616A]">{caption}</figcaption>
      )}
    </figure>
  )
}

function InfographicBlockView({ fields }: { fields: Record<string, unknown> }) {
  const title = typeof fields.title === 'string' ? fields.title : ''
  const subtitle = typeof fields.subtitle === 'string' ? fields.subtitle : ''
  const source = typeof fields.source === 'string' ? fields.source : ''
  const explanation = typeof fields.explanation === 'string' ? fields.explanation : ''
  const isIllustrative = Boolean(fields.isIllustrative)
  const items = Array.isArray(fields.items)
    ? (fields.items as Array<{ label?: string; highlight?: string; detail?: string }>)
    : []

  if (items.length === 0) return null

  return (
    <figure className="my-8 rounded-2xl border border-[#EE82FB]/35 bg-[#FDF2FA]/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {title && (
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#111111]">
              {title}
            </h3>
          )}
          {subtitle && <p className="mt-1 text-xs text-[#62616A]">{subtitle}</p>}
        </div>
        {isIllustrative && <IllustrativeBadge />}
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item, idx) => (
          <div key={idx} className="rounded-xl bg-white border border-[#E9E6EB] p-4">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF2E79]">
              {item.label}
            </p>
            <p className="mt-1 font-display text-base font-bold text-[#111111]">{item.highlight}</p>
            <p className="mt-1 text-xs text-[#62616A] leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>

      {(explanation || source) && (
        <figcaption className="mt-4 pt-3 border-t border-[#E9E6EB] text-xs text-[#62616A] space-y-1">
          {explanation && <p>{explanation}</p>}
          {source && <p className="text-[11px] text-[#8E8D96]">Source: {source}</p>}
        </figcaption>
      )}
    </figure>
  )
}

function CalloutBlockView({ fields }: { fields: Record<string, unknown> }) {
  const variant = typeof fields.variant === 'string' ? fields.variant : 'takeaway'
  const title = typeof fields.title === 'string' ? fields.title : 'Key Takeaway'
  const body = typeof fields.body === 'string' ? fields.body : ''

  const badgeLabel =
    variant === 'tip'
      ? 'Practical Tip'
      : variant === 'note'
        ? 'Editorial Note'
        : variant === 'illustrative'
          ? 'Illustrative Example'
          : 'Key Takeaway'

  return (
    <aside className="my-7 rounded-2xl border border-[#EE82FB]/35 bg-[#FDF2FA]/70 p-5 sm:p-6">
      <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF2E79]">
        {badgeLabel}
      </p>
      <h3 className="mt-1.5 font-display text-base sm:text-lg font-semibold text-[#111111]">
        {title}
      </h3>
      <p className="mt-2 text-sm text-[#4A4A52] leading-relaxed whitespace-pre-line">{body}</p>
    </aside>
  )
}

export function BlogEditorialBlock({ fields }: { fields?: Record<string, unknown> }) {
  if (!fields || typeof fields !== 'object') return null
  const blockType = fields.blockType

  switch (blockType) {
    case 'editorialImage':
      return <EditorialImageBlockView fields={fields} />
    case 'comparisonTable':
      return <ComparisonTableBlockView fields={fields} />
    case 'editorialChart':
      return <EditorialChartBlockView fields={fields} />
    case 'processDiagram':
      return <ProcessDiagramBlockView fields={fields} />
    case 'infographic':
      return <InfographicBlockView fields={fields} />
    case 'callout':
      return <CalloutBlockView fields={fields} />
    default:
      return null
  }
}
