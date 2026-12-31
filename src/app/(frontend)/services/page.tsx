import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'Creative Production & Social Media Services',
  description:
    'Explore G8G Media services: commercial video production, AI video creation, 3D Animation, social media management, Instagram Reels, and LinkedIn growth.',
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: 'Creative Production & Social Media Services | G8G Media',
    description:
      'Explore G8G Media services: commercial video production, AI video creation, 3D Animation, social media management, Instagram Reels, and LinkedIn growth.',
    url: `${SITE_URL}/services`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'G8G Media — Creative Production & Social Media Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Creative Production & Social Media Services | G8G Media',
    description:
      'Explore G8G Media services: commercial video production, AI video creation, 3D Animation, social media management, Instagram Reels, and LinkedIn growth.',
    images: ['/g8g-media-logo.png'],
  },
}

export default function ServicesPage() {
  redirect('/#services')
}
