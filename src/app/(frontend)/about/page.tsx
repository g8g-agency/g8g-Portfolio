import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: {
    absolute: 'About G8G Media & G8G Agency | Creative Media Studio',
  },
  description:
    'G8G Media is the creative media and video production division of G8G Agency, uniting filmmaking, 3D animation, AI visuals, and social growth for modern brands.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About G8G Media & G8G Agency | Creative Media Studio',
    description:
      'G8G Media is the creative media and video production division of G8G Agency, uniting filmmaking, 3D animation, AI visuals, and social growth for modern brands.',
    url: `${SITE_URL}/about`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'G8G Media & G8G Agency — Creative Media Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About G8G Media & G8G Agency | Creative Media Studio',
    description:
      'G8G Media is the creative media and video production division of G8G Agency, uniting filmmaking, 3D animation, AI visuals, and social growth for modern brands.',
    images: ['/g8g-media-logo.png'],
  },
}

export default function AboutPage() {
  redirect('/#about')
}
