'use client'

import React, { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[G8G Media Global Error]', error)
  }, [error])

  return (
    <html lang="en">
      <body className="bg-white text-[#111111] min-h-screen flex items-center justify-center p-6 font-sans">
        <div className="max-w-md text-center space-y-4">
          <span className="inline-block text-xs font-semibold text-[#FF2E79] uppercase tracking-widest px-3 py-1 rounded-full bg-[#FF2E79]/10 border border-[#FF2E79]/20">
            Error
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[#111111]">Something Went Wrong</h1>
          <p className="text-sm text-[#62616A]">
            A critical application error occurred. Please refresh or try again.
          </p>
          <div className="pt-2">
            <button
              onClick={() => reset()}
              className="px-6 py-2.5 rounded-full bg-[#111111] text-white font-semibold text-sm hover:bg-[#242429] transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
