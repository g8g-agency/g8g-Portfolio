import { MetadataRoute } from 'next'
import { getPublishedProjectSitemapEntries } from '@/lib/cms/projects'
import { getPublishedPostSitemapEntries } from '@/lib/cms/blog'
import { SITE_URL } from '@/lib/siteConfig'

const STATIC_LAST_MODIFIED = new Date('2026-12-07T00:00:00.000Z')

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL
  const [projectEntries, blogEntries] = await Promise.all([
    getPublishedProjectSitemapEntries(),
    getPublishedPostSitemapEntries(),
  ])

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/video-production`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/social-media-management`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/instagram-management`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/linkedin-management`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-video-production`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]

  const projectRoutes: MetadataRoute.Sitemap = projectEntries.map((entry) => ({
    url: `${baseUrl}/work/${entry.slug}`,
    lastModified: entry.updatedAt ? new Date(entry.updatedAt) : STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogEntries.map((entry) => ({
    url: `${baseUrl}/blog/${entry.slug}`,
    lastModified: entry.updatedAt ? new Date(entry.updatedAt) : STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.75,
  }))

  return [...staticRoutes, ...projectRoutes, ...blogRoutes]
}
