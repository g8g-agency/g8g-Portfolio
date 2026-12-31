import React from 'react'
import clsx from 'clsx'

interface EyebrowProps {
  children: React.ReactNode
  className?: string
  /** Show the decorative dot before the text */
  dot?: boolean
}

/**
 * Eyebrow – small all-caps label used above section headings.
 */
export function Eyebrow({ children, className, dot = true }: EyebrowProps) {
  return (
    <p
      className={clsx(
        'inline-flex items-center gap-2 font-body text-label font-semibold uppercase tracking-[0.16em] text-warm-grey',
        className,
      )}
    >
      {dot && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-brand-orange flex-shrink-0"
          aria-hidden="true"
        />
      )}
      {children}
    </p>
  )
}
