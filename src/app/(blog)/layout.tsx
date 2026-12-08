import type { Metadata } from 'next'
import '@/styles/index.css'
import { BlogHeader } from '@/components/blog/BlogHeader'
import { BlogFooter } from '@/components/blog/BlogFooter'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Blog & Production Insights | G8G Media',
    template: '%s | G8G Media',
  },
  description:
    'Editorial insights, production breakdowns, and guides from G8G Media on video production, 3D CGI, AI-assisted visuals, and digital brand growth.',
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://image.mux.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://stream.mux.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#F7F7F8] text-[#111111] antialiased min-h-screen flex flex-col font-body">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <BlogHeader />

        <div className="flex-1 flex flex-col">{children}</div>

        <BlogFooter />
      </body>
    </html>
  )
}
