import type { Metadata } from 'next'
import '@/styles/index.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'G8G Media | Creative Media & Digital Brand Growth',
    template: '%s | G8G Media',
  },
  description:
    'G8G Media is a creative media and digital brand growth company helping brands build, manage, and grow their online presence through social media management, content creation, video production, CGI, and brand strategy.',
  keywords: [
    'creative media agency',
    'digital brand growth',
    'social media management',
    'Instagram and LinkedIn management',
    'content creation',
    'commercial video production',
    '3D animation studio',
    'CGI advertising',
    'AI-assisted video creation',
    'brand strategy',
    'G8G Media',
    'G8G Agency',
  ],
  authors: [{ name: 'G8G Agency', url: SITE_URL }],
  creator: 'G8G Agency',
  publisher: 'G8G Agency',
  category: 'Creative Media, Social Media Management & Digital Brand Growth',
  classification: 'Creative Media & Digital Brand Growth Company',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['en_GB', 'en_AE', 'en_IN'],
    url: SITE_URL,
    siteName: 'G8G Media',
    title: 'G8G Media | Creative Media & Digital Brand Growth',
    description:
      'G8G Media is a creative media and digital brand growth company uniting social media management, content creation, video production, CGI, and brand strategy.',
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'G8G Media — Creative Media & Digital Brand Growth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@g8gmedia',
    creator: '@g8gmedia',
    title: 'G8G Media | Creative Media & Digital Brand Growth',
    description:
      'G8G Media is a creative media and digital brand growth company uniting social media management, content creation, video production, CGI, and brand strategy.',
    images: ['/g8g-media-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  verification: {
    google: 'google7327da03ee3a5026',
  },
  other: {
    'geo.region': 'GLOBAL',
    'geo.placename': 'Worldwide',
    'revisit-after': '7 days',
    rating: 'general',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts Preconnect and Stylesheet */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Preconnect & DNS-Prefetch for Mux Video and Image CDN */}
        <link rel="preconnect" href="https://image.mux.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://stream.mux.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://image.mux.com" />
        <link rel="dns-prefetch" href="https://stream.mux.com" />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased min-h-screen flex flex-col font-body">
        {/* Accessibility skip-to-content link */}
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Navbar />

        <div className="flex-1 flex flex-col">{children}</div>

        <Footer />
      </body>
    </html>
  )
}
