import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { SITE_URL } from '@/lib/siteConfig'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Selected Work & Brand Campaigns',
  description:
    'Explore selected brand films, 3D Animation, product commercials, and creative campaigns by G8G Media across hospitality, real estate, F&B, travel, and tech.',
  alternates: {
    canonical: `${SITE_URL}/work`,
  },
  openGraph: {
    title: 'Selected Work & Brand Campaigns | G8G Media',
    description:
      'Explore selected brand films, 3D Animation, product commercials, and creative campaigns by G8G Media across hospitality, real estate, F&B, travel, and tech.',
    url: `${SITE_URL}/work`,
    images: [
      {
        url: '/g8g-media-logo.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Selected Work & Brand Campaigns | G8G Media',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selected Work & Brand Campaigns | G8G Media',
    description:
      'Explore selected brand films, commercials, product videos, and visual concepts by G8G Media across hospitality, real estate, F&B, travel, and tech.',
    images: ['/g8g-media-logo.png'],
  },
}

export default function WorkPage() {
  redirect('/#work')
}
