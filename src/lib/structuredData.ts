/**
 * Structured Data (JSON-LD) generators for G8G Agency & G8G Media.
 * Comprehensive SEO, AEO (Answer Engine Optimization), and GEO (Generative Engine Optimization) schemas.
 * Strictly adheres to verified business facts without fictitious awards, ratings, or fake reviews.
 */
import { Project } from '../data/projects'
import type { BlogPostItem } from './cms/blog'
import { CONTACT_EMAIL, SITE_URL } from './siteConfig'

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface FaqItem {
  question: string
  answer: string
}

/**
 * Converts mm:ss or text duration into ISO 8601 Duration format (e.g. "0:38" -> "PT38S", "1:45" -> "PT1M45S")
 */
export function formatDurationISO(durationStr?: string): string {
  if (!durationStr) return 'PT1M'
  const parts = durationStr.split(':').map((s) => parseInt(s.trim(), 10))
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    const mins = parts[0]
    const secs = parts[1]
    if (mins === 0) return `PT${secs}S`
    if (secs === 0) return `PT${mins}M`
    return `PT${mins}M${secs}S`
  }
  return 'PT1M'
}

/**
 * Primary Organization and ProfessionalService Schema (SEO + GEO).
 * Provides clear entity identity, geographic reach, and service catalog for search and generative engines.
 */
export function getOrganizationSchema(origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: 'G8G Media',
    alternateName: ['G8G Agency', 'G8G Creative Studio'],
    url: origin,
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/g8g-media-logo.png`,
      caption: 'G8G Media Studio Emblem',
      width: '1200',
      height: '630',
    },
    slogan: 'We Make Brands Impossible to Ignore.',
    email: CONTACT_EMAIL,
    description:
      'G8G Media (a division of G8G Agency) is a creative media and digital brand growth company delivering social media management (Instagram & LinkedIn), content creation, video production, 3D animation, animation, AI-assisted visuals, and brand strategy.',
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Worldwide',
      },
      {
        '@type': 'Country',
        name: 'United States',
      },
      {
        '@type': 'Country',
        name: 'United Arab Emirates',
      },
      {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      {
        '@type': 'Country',
        name: 'India',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'European Union',
      },
    ],
    sameAs: ['https://www.instagram.com/g8gmedia/'],
    knowsAbout: [
      'Creative Video Production',
      'Commercial Advertising',
      'Brand Films',
      'Product Videos',
      '3D Animation & Motion',
      'AI-Assisted Video Creation',
      'Digital Content Strategy',
      'Instagram & LinkedIn Social Media Management',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'G8G Media Capabilities',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Creative Video Production & Filmmaking',
            description:
              'Commercials, brand films, product videos, and narrative storytelling engineered for audience retention.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '3D animation, 3D Animation & AI-Assisted Visual Creation',
            description:
              'Photorealistic 3D Animation, motion design, and AI-assisted video creation for modern brand campaigns.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Digital Content Strategy & Brand Growth',
            description:
              'Content planning, campaign structure, and ongoing social media management for Instagram and LinkedIn.',
          },
        },
      ],
    },
  }
}

/**
 * WebSite Schema for Search Sitelinks and Generative Search Indexing
 */
export function getWebsiteSchema(origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: origin,
    name: 'G8G Media',
    alternateName: ['G8G Agency Portfolio', 'G8G Media Studio'],
    publisher: {
      '@id': `${origin}/#organization`,
    },
    description:
      'We make brands impossible to ignore. G8G Media delivers video production, 3D animation, animation, AI-assisted visual creation, content strategy, and Instagram & LinkedIn growth.',
    inLanguage: 'en-US',
  }
}

/**
 * FAQPage Schema (Answer Engine Optimization - AEO).
 * Enables Google AI Overviews, Perplexity, Claude, and ChatGPT to directly cite answers.
 */
export function getFaqSchema(faqs: FaqItem[], origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${origin}/#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * Video Production Service Schema (SEO + GEO).
 */
export function getVideoProductionServiceSchema(origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${origin}/services/video-production#service`,
    name: 'Video Production, 3D animation, AI Video & Brand Growth',
    serviceType: 'Video Production & Digital Brand Growth',
    provider: {
      '@id': `${origin}/#organization`,
    },
    description:
      'End-to-end creative services by G8G Media, uniting commercial video production, 3D Animation, animation, AI-assisted video creation, content strategy, and Instagram & LinkedIn social media management.',
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'G8G Media Service Capabilities',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Commercial Video Production & Brand Films',
            description:
              'Commercials, brand films, and product videos built for clarity, visual craft, and audience retention.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '3D animation, 3D Animation & AI-Assisted Video Creation',
            description:
              'Photorealistic 3D Animation, motion design, and AI-assisted visual production for product and brand campaigns.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Digital Content Strategy & Social Media Management',
            description:
              'Ongoing content planning, creative direction, and social media management for Instagram and LinkedIn.',
          },
        },
      ],
    },
  }
}

export interface DedicatedServiceSchemaInput {
  slug: string
  name: string
  serviceType: string
  description: string
  deliverables: string[]
}

/**
 * Generates Service JSON-LD for dedicated commercial service landing pages.
 */
export function getDedicatedServiceSchema(
  service: DedicatedServiceSchemaInput,
  origin: string = SITE_URL,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${origin}/services/${service.slug}#service`,
    name: service.name,
    serviceType: service.serviceType,
    url: `${origin}/services/${service.slug}`,
    provider: {
      '@id': `${origin}/#organization`,
    },
    description: service.description,
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.name} Deliverables`,
      itemListElement: service.deliverables.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item,
        },
      })),
    },
  }
}

/**
 * HowTo Schema for Production Workflow (AEO).
 * Structures the 4-step production workflow for AI reasoning engines.
 */
export function getProductionProcessSchema(origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${origin}/#process`,
    name: 'G8G Media Creative & Brand Growth Process: From Brief to Brand Growth',
    description:
      'A collaborative four-stage workflow that keeps every project aligned on brand strategy, creative craft, and audience channels.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Discover',
        text: 'Define the audience, brand goals, channels, and creative direction.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Develop',
        text: 'Shape the content strategy, concept, script, and visual references.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Produce',
        text: 'Create, film, animate, edit, and refine the visual assets.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Deliver',
        text: 'Publish and deliver approved assets formatted for web, campaigns, and social platforms.',
      },
    ],
  }
}

/**
 * VideoObject Schema for Case Studies and Portfolio Commercials (AEO + SEO Video Rich Results).
 */
export function getVideoObjectSchema(project: Project, origin: string = SITE_URL) {
  const thumbnailUrl = project.thumbnail
    ? project.thumbnail.startsWith('http')
      ? project.thumbnail
      : `${origin}${project.thumbnail}`
    : `${origin}/g8g-media-logo.png`

  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${origin}/work/${project.slug}#video`,
    name: project.title,
    description: project.description,
    thumbnailUrl: [thumbnailUrl],
    uploadDate: project.createdAt || project.updatedAt || `${project.year || 2025}-01-01T00:00:00Z`,
    contentUrl: project.videoUrl || undefined,
    embedUrl: project.videoUrl || undefined,
    duration: formatDurationISO(project.duration),
    inLanguage: 'en-US',
    productionCompany: {
      '@id': `${origin}/#organization`,
    },
    creator: {
      '@id': `${origin}/#organization`,
    },
  }
}

/**
 * BreadcrumbList Schema for Navigation Hierarchy
 */
export function getBreadcrumbSchema(items: BreadcrumbItem[], origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  }
}

/**
 * ContactPage Schema for Contact Portal (SEO + GEO Local Entity)
 */
export function getContactPageSchema(origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${origin}/contact#contactpage`,
    url: `${origin}/contact`,
    name: 'Contact G8G Media',
    description:
      'Direct project inquiry portal for G8G Media across social media management, content creation, video production, 3D animation, and brand strategy.',
    mainEntity: {
      '@type': 'ContactPoint',
      contactType: 'Project Inquiries & Partnerships',
      email: CONTACT_EMAIL,
      availableLanguage: ['English'],
      areaServed: 'Worldwide',
    },
  }
}

/**
 * Portfolio ItemList Schema for /work (SEO + AEO List Citation)
 */
export function getPortfolioCollectionSchema(projects: Project[], origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${origin}/work#portfolio`,
    name: 'G8G Media Selected Case Studies & Commercials',
    itemListElement: projects.map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: p.title,
      url: `${origin}/work/${p.slug}`,
      description: p.description,
    })),
  }
}

/**
 * CaseStudy CreativeWork Schema
 */
export function getCaseStudySchema(
  project: Project,
  origin: string = SITE_URL,
  options?: { location?: string; descriptionOverride?: string; headlineOverride?: string },
) {
  const hasVideo = Boolean(project.videoUrl || project.playbackId)

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${origin}/work/${project.slug}#work`,
    url: `${origin}/work/${project.slug}`,
    headline: options?.headlineOverride || project.title,
    name: project.title,
    description: options?.descriptionOverride || project.description,
    creator: {
      '@id': `${origin}/#organization`,
    },
    publisher: {
      '@id': `${origin}/#organization`,
    },
    ...(options?.location
      ? {
          contentLocation: {
            '@type': 'Place',
            name: options.location,
          },
        }
      : {}),
    genre: project.categoryLabel,
    keywords: [project.categoryLabel, ...project.deliverables, ...project.technologies],
    inLanguage: 'en-US',
    aspectRatio: project.aspect,
    duration: project.duration,
    ...(hasVideo
      ? {
          video: getVideoObjectSchema(project, origin),
        }
      : {}),
  }
}

/**
 * BlogPosting Schema for Editorial Articles (SEO + AEO + GEO)
 */
export function getBlogPostingSchema(post: BlogPostItem, origin: string = SITE_URL) {
  const rawImage = post.ogImagePath || post.featuredImagePath || '/g8g-media-logo.png'
  const imageUrl = rawImage.startsWith('http') ? rawImage : `${origin}${rawImage}`
  const articleUrl = post.canonicalUrl || `${origin}/blog/${post.slug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: [imageUrl],
    datePublished: post.publishedAt || post.createdAt || undefined,
    dateModified: post.updatedAt || post.publishedAt || post.createdAt || undefined,
    author: {
      '@type': 'Person',
      name: post.authorName || 'Harsh Raj',
    },
    publisher: {
      '@id': `${origin}/#organization`,
    },
    articleSection: post.category?.name || undefined,
    keywords: post.tags.length > 0 ? post.tags : undefined,
    inLanguage: 'en-US',
  }
}

/**
 * Blog CollectionPage Schema for /blog (SEO + AEO)
 */
export function getBlogCollectionSchema(posts: BlogPostItem[], origin: string = SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${origin}/blog#collection`,
    url: `${origin}/blog`,
    name: 'G8G Media Blog & Editorial Insights',
    description:
      'Editorial insights on social media management, content creation, brand strategy, video production, 3D Animation, and digital brand growth.',
    publisher: {
      '@id': `${origin}/#organization`,
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${origin}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  }
}
