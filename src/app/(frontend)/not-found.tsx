import React from 'react'
import type { Metadata } from 'next'
import { PageContainer } from '@/components/layout/PageContainer'
import { Button } from '@/components/ui/Button'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'Page Not Found | G8G Media',
  },
  description: 'The page you requested could not be found on G8G Media.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <main id="main-content" className="pt-32 pb-24 min-h-[70vh] flex items-center bg-white">
      <PageContainer>
        <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-6">
          <span className="font-body text-xs font-semibold text-accent uppercase tracking-widest px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
            Error 404 · Page Not Found
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary tracking-tight">
            Page Not Found
          </h1>
          <p className="text-base text-text-muted leading-relaxed">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="pt-4 flex flex-wrap gap-4 justify-center">
            <Button as="a" href="/" variant="primary" size="md" className="gap-2">
              <ArrowLeft size={16} />
              <span>Return to Homepage</span>
            </Button>
            <Button as="a" href="/work" variant="secondary" size="md">
              Explore Portfolio
            </Button>
          </div>
        </div>
      </PageContainer>
    </main>
  )
}
