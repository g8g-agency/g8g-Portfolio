import type { FaqItem } from '@/lib/structuredData'

export interface ServicePortfolioProof {
  slug: string
  title: string
  client: string
  category: string
  summary: string
  thumbnail: string
}

export interface ServiceCapabilityBlock {
  title: string
  description: string
}

export interface ServiceRelatedLink {
  href: string
  label: string
  description: string
}

export interface DedicatedServicePageData {
  slug:
    | 'social-media-management'
    | 'instagram-management'
    | 'linkedin-management'
    | 'ai-video-production'
  breadcrumbLabel: string
  seoTitle: string
  seoDescription: string
  serviceType: string
  eyebrow: string
  h1Prefix: string
  h1Accent: string
  heroLead: string
  enquiryQuery: string
  heroImage: {
    src: string
    alt: string
  }
  overviewTitle: string
  overviewBody: string
  capabilities: ServiceCapabilityBlock[]
  deliverablesTitle: string
  deliverables: string[]
  portfolioProof: ServicePortfolioProof[]
  process: Array<{
    step: string
    title: string
    description: string
  }>
  faqs: FaqItem[]
  relatedServices: ServiceRelatedLink[]
}

export const DEDICATED_SERVICE_PAGES: Record<
  DedicatedServicePageData['slug'],
  DedicatedServicePageData
> = {
  'social-media-management': {
    slug: 'social-media-management',
    breadcrumbLabel: 'Social Media Management',
    seoTitle: 'Social Media Management Agency for Businesses',
    seoDescription:
      'G8G Media manages ongoing social media content, Reels, creative direction, and publishing across Instagram and LinkedIn for modern brands.',
    serviceType: 'Social Media Management',
    eyebrow: 'SOCIAL MEDIA MANAGEMENT AGENCY',
    h1Prefix: 'Social Media Management Built for ',
    h1Accent: 'Consistent Brand Growth.',
    heroLead:
      'We combine creative direction, short-form video production, and structured publishing calendars to manage your brand presence across Instagram and LinkedIn.',
    enquiryQuery: 'social-management',
    heroImage: {
      src: 'https://image.mux.com/apm004xCrwZSbPpnto84DaNsCQ6Byxuk9MAAwG6uhzN00/thumbnail.webp?time=36&width=1200&height=750&fit_mode=smartcrop',
      alt: 'Social-first video production frame by G8G Media',
    },
    overviewTitle: 'Creative production and channel management under one roof.',
    overviewBody:
      'Most businesses struggle with social media because strategy, video editing, design, and posting are fragmented across separate freelancers. G8G Media unifies content planning, short-form production, and ongoing publishing for Instagram and LinkedIn so every post reflects your brand positioning.',
    capabilities: [
      {
        title: 'Content Pillars & Monthly Calendars',
        description:
          'Structured editorial calendars aligned with product launches, seasonal campaigns, and buyer questions.',
      },
      {
        title: 'Short-Form Video & Visual Production',
        description:
          'Vertical Reels, product cutdowns, motion graphics, and branded carousels produced directly by our media team.',
      },
      {
        title: 'Platform-Native Execution (Instagram & LinkedIn)',
        description:
          'Distinct creative formats and copy tailored to how audiences discover brands on Instagram versus LinkedIn.',
      },
      {
        title: 'Consistent Publishing & Brand Governance',
        description:
          'Predictable review checkpoints, caption writing, hashtag/topic alignment, and clean visual grid consistency.',
      },
    ],
    deliverablesTitle: 'What is included in a social media management engagement',
    deliverables: [
      'Channel audit and monthly content strategy alignment',
      'Structured content calendar with creative briefs and copywriting',
      'Reels, short-form video edits, carousels, and static visual assets',
      'Scheduled publishing across Instagram and LinkedIn',
      '16:9 and 9:16 multi-format asset adaptation when paired with brand films',
      'Pre-publishing review workflow so your team approves content cleanly',
    ],
    portfolioProof: [
      {
        slug: 'the-shawarma-factory',
        title: 'The Shawarma Factory',
        client: 'The Shawarma Factory',
        category: 'Social & AI-Assisted Video',
        summary:
          'An engaging, social-ready promotional food-review film built for mobile feeds and local discovery.',
        thumbnail:
          'https://image.mux.com/apm004xCrwZSbPpnto84DaNsCQ6Byxuk9MAAwG6uhzN00/thumbnail.webp?time=36&width=1200&height=750&fit_mode=smartcrop',
      },
      {
        slug: 'giordano',
        title: 'Giordano',
        client: 'Giordano',
        category: 'Commercial & Social Product Film',
        summary:
          'High-contrast product storytelling crafted to elevate everyday brand presence across digital channels.',
        thumbnail:
          'https://image.mux.com/xrGxtM42QXSKc2dsptj00KxWxth2E9z02u0159yloSnlU8/thumbnail.webp?time=19.7&width=1200&height=750&fit_mode=smartcrop',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Audit & Positioning',
        description:
          'We review your existing channels, brand guidelines, products, and audience priorities across India or international markets.',
      },
      {
        step: '02',
        title: 'Content Calendar & Scripting',
        description:
          'We define monthly themes, Reels hooks, LinkedIn topics, and visual directions before production begins.',
      },
      {
        step: '03',
        title: 'Asset Production & Editing',
        description:
          'Our team edits short-form videos, designs carousels, and adapts campaign footage into native social formats.',
      },
      {
        step: '04',
        title: 'Review & Publishing',
        description:
          'You review the scheduled batch, request refinements, and we manage consistent publishing across Instagram and LinkedIn.',
      },
    ],
    faqs: [
      {
        question: 'Which social media platforms does G8G Media manage?',
        answer:
          'G8G Media focuses on ongoing social media management for Instagram and LinkedIn, pairing creative video/visual production with structured content calendars and publishing.',
      },
      {
        question: 'Can you produce the videos and Reels needed for our social channels?',
        answer:
          'Yes. Because G8G Media is a creative production and brand growth studio, we handle scripting, video editing, 3D/motion overlays, and AI-assisted visuals alongside channel management.',
      },
      {
        question: 'Do you work with businesses outside India?',
        answer:
          'Yes. We work remotely with businesses in India as well as international brands across the UK, UAE, US, and Europe through structured review and delivery workflows.',
      },
    ],
    relatedServices: [
      {
        href: '/services/instagram-management',
        label: 'Instagram Management',
        description: 'Reels-first production, visual grid curation, and brand storytelling.',
      },
      {
        href: '/services/linkedin-management',
        label: 'LinkedIn Management',
        description: 'B2B company page content and founder-led LinkedIn positioning.',
      },
      {
        href: '/services/ai-video-production',
        label: 'AI Video Production',
        description: 'AI-assisted and hybrid visuals for fast-moving social campaigns.',
      },
    ],
  },

  'instagram-management': {
    slug: 'instagram-management',
    breadcrumbLabel: 'Instagram Management',
    seoTitle: 'Instagram Management & Reels Agency',
    seoDescription:
      'Dedicated Instagram management agency for brands: Reels production, visual grid curation, captions, and consistent publishing by G8G Media.',
    serviceType: 'Instagram Management',
    eyebrow: 'INSTAGRAM MANAGEMENT AGENCY',
    h1Prefix: 'Instagram Management & ',
    h1Accent: 'Reels That Hold Attention.',
    heroLead:
      'Turn your Instagram profile into a cohesive visual storefront with Reels-first storytelling, sharp hooks, and consistent publishing.',
    enquiryQuery: 'instagram-growth',
    heroImage: {
      src: 'https://image.mux.com/xrGxtM42QXSKc2dsptj00KxWxth2E9z02u0159yloSnlU8/thumbnail.webp?time=19.7&width=1200&height=750&fit_mode=smartcrop',
      alt: 'Luxury product visual frame for Giordano by G8G Media',
    },
    overviewTitle: 'Built for visual-first discovery on Instagram.',
    overviewBody:
      'Instagram rewards strong opening frames, cohesive feed aesthetics, and consistent publishing rhythms. We help lifestyle, hospitality, food & beverage, and D2C brands translate their products into 9:16 Reels, carousels, and clean profile storytelling without generic templates.',
    capabilities: [
      {
        title: 'Instagram Reels Production & Editing',
        description:
          'Hook-driven 9:16 vertical edits, pacing, sound design, and clean on-screen typography built for retention.',
      },
      {
        title: 'Visual Grid & Carousel Design',
        description:
          'Cohesive cover frames, educational/product carousels, and art-directed typography that elevate brand perception.',
      },
      {
        title: 'Copywriting & Publishing Cadence',
        description:
          'Concise captions, clear calls to action, and reliable scheduling aligned with your campaign calendar.',
      },
      {
        title: 'Campaign & Launch Cutdowns',
        description:
          'Repurpose hero brand films, product shoots, or AI-assisted visuals into multi-part Instagram Reels series.',
      },
    ],
    deliverablesTitle: 'Instagram management deliverables',
    deliverables: [
      'Monthly Instagram content calendar and Reels hook concepts',
      '9:16 vertical Reels edits with motion graphics and captions',
      'Branded carousel posts and cohesive feed cover visuals',
      'Caption writing and scheduled publishing',
      'Approval workflow before content goes live',
    ],
    portfolioProof: [
      {
        slug: 'the-shawarma-factory',
        title: 'The Shawarma Factory',
        client: 'The Shawarma Factory',
        category: 'Short-Form Food & Lifestyle Video',
        summary:
          'Conversational, fast-paced promotional video crafted for local hospitality discovery and mobile viewing.',
        thumbnail:
          'https://image.mux.com/apm004xCrwZSbPpnto84DaNsCQ6Byxuk9MAAwG6uhzN00/thumbnail.webp?time=36&width=1200&height=750&fit_mode=smartcrop',
      },
      {
        slug: 'giordano',
        title: 'Giordano',
        client: 'Giordano',
        category: 'Product Commercial',
        summary:
          'Refined product framing and macro visual pacing suited to premium retail and social feeds.',
        thumbnail:
          'https://image.mux.com/xrGxtM42QXSKc2dsptj00KxWxth2E9z02u0159yloSnlU8/thumbnail.webp?time=19.7&width=1200&height=750&fit_mode=smartcrop',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Profile & Visual Audit',
        description:
          'We evaluate your bio, highlights, visual consistency, and existing Reels/carousel formats.',
      },
      {
        step: '02',
        title: 'Reels & Carousel Planning',
        description:
          'We map monthly content pillars around product highlights, behind-the-scenes stories, and audience hooks.',
      },
      {
        step: '03',
        title: 'Vertical Production',
        description:
          'We edit vertical Reels, design carousels, and prepare cohesive cover thumbnails and captions.',
      },
      {
        step: '04',
        title: 'Scheduled Publishing',
        description:
          'Once approved by your team, we publish consistently on schedule and refine upcoming batches.',
      },
    ],
    faqs: [
      {
        question: 'Do we need to send raw footage for Instagram Reels?',
        answer:
          'You can share raw product clips or shoot footage, or pair Instagram management with our AI-assisted video, 3D Animation, or commercial production services when no raw shoot exists.',
      },
      {
        question: 'Does G8G Media guarantee a specific follower count or viral reach?',
        answer:
          'No credible agency can guarantee organic algorithm outcomes. We focus on controllable quality: consistent publishing, strong visual craft, clear hooks, and brand-aligned storytelling.',
      },
      {
        question: 'Can Instagram management be combined with LinkedIn management?',
        answer:
          'Yes. Many clients combine both under our Social Media Management retainer so visual production assets work harder across both consumer and B2B audiences.',
      },
    ],
    relatedServices: [
      {
        href: '/services/social-media-management',
        label: 'Social Media Management',
        description: 'Unified multi-channel management across Instagram and LinkedIn.',
      },
      {
        href: '/services/video-production',
        label: 'Commercial Video Production',
        description: 'Hero brand films and product commercials ready for social cutdowns.',
      },
      {
        href: '/services/ai-video-production',
        label: 'AI Video Production',
        description: 'Create visual campaign assets without waiting for a physical shoot.',
      },
    ],
  },

  'linkedin-management': {
    slug: 'linkedin-management',
    breadcrumbLabel: 'LinkedIn Management',
    seoTitle: 'LinkedIn Management Agency for Brands & Founders',
    seoDescription:
      'B2B LinkedIn management agency for company pages and founders: content strategy, carousels, video cuts, and consistent publishing by G8G Media.',
    serviceType: 'LinkedIn Management',
    eyebrow: 'LINKEDIN MANAGEMENT AGENCY',
    h1Prefix: 'LinkedIn Management for ',
    h1Accent: 'B2B Credibility & Presence.',
    heroLead:
      'Build a sharp, authoritative LinkedIn presence for your company page and leadership team with structured storytelling, visual carousels, and native video.',
    enquiryQuery: 'linkedin-management',
    heroImage: {
      src: '/images/showcase/meraki-main.png',
      alt: 'Technology and B2B explainer visual frame by G8G Media',
    },
    overviewTitle: 'Designed for decision-makers, partners, and B2B buyers.',
    overviewBody:
      'LinkedIn is where prospective clients, partners, and enterprise buyers verify your credibility before replying to an email or booking a call. G8G Media turns your real capabilities, case studies, and leadership perspective into consistent, readable LinkedIn posts, carousels, and short product videos.',
    capabilities: [
      {
        title: 'Company Page Content & Positioning',
        description:
          'Clear, jargon-free posts that communicate what your business builds, who it serves, and real project proof.',
      },
      {
        title: 'Founder & Executive Content Support',
        description:
          'Structured post drafting and editing based on your leadership team’s actual insights and market perspective.',
      },
      {
        title: 'Visual Carousels & Product Video Cuts',
        description:
          'Clean document carousels, UI/product explainers, and 16:9 or 1:1/4:5 video clips built for LinkedIn feeds.',
      },
      {
        title: 'Editorial Consistency Without Fluff',
        description:
          'Zero engagement-bait clichés—every post reinforces domain authority and links buyers naturally to your work.',
      },
    ],
    deliverablesTitle: 'LinkedIn management deliverables',
    deliverables: [
      'Company page positioning and monthly LinkedIn content calendar',
      'Long-form and short-form LinkedIn post copywriting',
      'Branded PDF/document carousels and clean static graphics',
      'Native LinkedIn video cutdowns from brand films or product explainers',
      'Scheduled publishing and pre-publish approval checkpoints',
    ],
    portfolioProof: [
      {
        slug: 'make-your-trip',
        title: 'Make Your Trip',
        client: 'Make Your Trip',
        category: 'Digital Platform & Travel Tech',
        summary:
          'Clear digital product storytelling structured to communicate platform value to audiences online.',
        thumbnail:
          'https://image.mux.com/MP3DuFGuhTlLI8MyK8rHEzpb9evbHHMnGQTgxgSOJcE/thumbnail.webp?time=2&width=1200&height=750&fit_mode=smartcrop',
      },
      {
        slug: 'nexa-audio-commercial',
        title: 'Billionaire Rubaab',
        client: 'Billionaire Rubaab',
        category: 'Real Estate Promotional Film',
        summary:
          'Dynamic real-estate presentation video suited to investor, partner, and buyer communications.',
        thumbnail:
          'https://image.mux.com/IQyVun31Y119GINd5q37q6GqTw2S02WKH02u02rvlew02HI/thumbnail.webp?time=41.5&width=1200&height=750&fit_mode=smartcrop',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Voice & ICP Alignment',
        description:
          'We align on your target buyers, brand tone, and the core problems your company solves.',
      },
      {
        step: '02',
        title: 'Topic & Format Planning',
        description:
          'We structure a balanced monthly mix of case-study breakdowns, product insights, and visual carousels.',
      },
      {
        step: '03',
        title: 'Writing & Visual Design',
        description:
          'Our editorial and design team drafts posts, designs carousels, and cuts native video assets.',
      },
      {
        step: '04',
        title: 'Approval & Publishing',
        description:
          'You approve every post before it goes live on your company page or executive profile.',
      },
    ],
    faqs: [
      {
        question: 'Can you manage both our LinkedIn company page and founder profile?',
        answer:
          'Yes. We can structure content for your company page, founder/leadership profiles, or both so your brand narrative stays consistent.',
      },
      {
        question: 'Do you run cold outbound LinkedIn DM spam?',
        answer:
          'No. G8G Media focuses on content strategy, creative production, visual carousels, and consistent brand publishing—not automated cold-DM spam.',
      },
      {
        question: 'Do you work with B2B companies in India, the UK, and globally?',
        answer:
          'Yes. Our remote editorial and production workflow supports B2B, tech, hospitality, and real-estate teams in India and internationally.',
      },
    ],
    relatedServices: [
      {
        href: '/services/social-media-management',
        label: 'Social Media Management',
        description: 'Full social management spanning LinkedIn and Instagram.',
      },
      {
        href: '/services/instagram-management',
        label: 'Instagram Management',
        description: 'Reels and visual storytelling for consumer-facing discovery.',
      },
      {
        href: '/services/video-production',
        label: 'Video Production',
        description: 'Commercial brand films and explainers you can repurpose on LinkedIn.',
      },
    ],
  },

  'ai-video-production': {
    slug: 'ai-video-production',
    breadcrumbLabel: 'AI Video Production',
    seoTitle: 'AI Video Production Agency & Hybrid Visuals',
    seoDescription:
      'G8G Media is an AI video production agency combining generative AI tools with human creative direction, editing, sound, and VFX compositing.',
    serviceType: 'AI Video Production & Hybrid Visuals',
    eyebrow: 'AI VIDEO PRODUCTION AGENCY',
    h1Prefix: 'AI Video Production Guided by ',
    h1Accent: 'Human Creative Direction.',
    heroLead:
      'Transform still property photos, product concepts, and ambitious campaign scripts into polished promotional films—blending generative AI with real editing, sound design, and VFX compositing.',
    enquiryQuery: 'ai-video',
    heroImage: {
      src: 'https://image.mux.com/4c00EjB2F01ZXuuBzcIFIKjkgriaqq5csYEWD6m68nOp4/thumbnail.webp?time=15&width=1200&height=750&fit_mode=smartcrop',
      alt: 'AI-assisted hospitality film frame for Welcome Hotel by ITC',
    },
    overviewTitle: 'Why hybrid AI + human direction outperforms raw AI clips.',
    overviewBody:
      'Unedited generative AI clips often suffer from inconsistent branding, awkward pacing, and unusable artifacts. G8G Media uses AI-assisted image-to-video and visual generation inside a disciplined commercial production pipeline—combining creative direction, colour grading, sound design, and compositing to deliver brand-safe films.',
    capabilities: [
      {
        title: 'AI Image-to-Video for Real Properties & Products',
        description:
          'Turn existing architectural photographs, hospitality spaces, or product stills into dynamic cinematic sequences without a full location crew.',
      },
      {
        title: 'Hybrid Live-Action + AI Visuals',
        description:
          'Blend real brand footage with AI-generated scene extensions, mood sequences, and stylized visual transitions.',
      },
      {
        title: 'Rapid Concept & Campaign Prototyping',
        description:
          'Explore visual directions, storyboards, and ad hooks quickly before committing to large-scale physical shoots.',
      },
      {
        title: 'Full Editorial Finish & Multi-Format Delivery',
        description:
          'Every AI-assisted film receives human editing, pacing, typography, licensed audio/sound design, and 16:9 + 9:16 exports.',
      },
    ],
    deliverablesTitle: 'AI video production deliverables',
    deliverables: [
      'Creative concept, script, and visual direction treatment',
      'AI-assisted video generation and image-to-video sequences',
      'Human editorial cut, colour grading, and VFX compositing',
      'Voiceover, music, and sound design integration',
      '16:9 widescreen master and 9:16 social/Reels cutdowns',
    ],
    portfolioProof: [
      {
        slug: 'welcome-hotel-by-itc',
        title: 'Welcome Hotel by ITC',
        client: 'Welcome Hotel by ITC',
        category: 'AI-Assisted Hospitality Film',
        summary:
          'An AI-assisted advertising film crafted to showcase hospitality and heritage atmosphere in Bodh Gaya, Bihar.',
        thumbnail:
          'https://image.mux.com/4c00EjB2F01ZXuuBzcIFIKjkgriaqq5csYEWD6m68nOp4/thumbnail.webp?time=15&width=1200&height=750&fit_mode=smartcrop',
      },
      {
        slug: 'nexa-audio-commercial',
        title: 'Billionaire Rubaab',
        client: 'Billionaire Rubaab',
        category: 'AI Image-to-Video Real Estate Film',
        summary:
          'Dynamic promotional real-estate video built using AI image-to-video techniques on actual property visuals.',
        thumbnail:
          'https://image.mux.com/IQyVun31Y119GINd5q37q6GqTw2S02WKH02u02rvlew02HI/thumbnail.webp?time=41.5&width=1200&height=750&fit_mode=smartcrop',
      },
      {
        slug: 'the-shawarma-factory',
        title: 'The Shawarma Factory',
        client: 'The Shawarma Factory',
        category: 'AI-Assisted Promotional Video',
        summary:
          'Engaging, conversational food-review style commercial produced with AI-assisted visual workflows.',
        thumbnail:
          'https://image.mux.com/apm004xCrwZSbPpnto84DaNsCQ6Byxuk9MAAwG6uhzN00/thumbnail.webp?time=36&width=1200&height=750&fit_mode=smartcrop',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Brief & Reference Audit',
        description:
          'We review your existing product/property photos, brand guidelines, and target campaign channels.',
      },
      {
        step: '02',
        title: 'Storyboard & Visual Direction',
        description:
          'We lock the script, pacing, and visual style frames before generating motion sequences.',
      },
      {
        step: '03',
        title: 'AI Generation & Compositing',
        description:
          'We generate controlled sequences, refine continuity, and composite real brand elements or typography.',
      },
      {
        step: '04',
        title: 'Editorial Polish & Delivery',
        description:
          'We finish with colour, sound design, and multi-format exports ready for web and social.',
      },
    ],
    faqs: [
      {
        question: 'When should a brand choose AI video production over a traditional shoot?',
        answer:
          'AI-assisted production works especially well when you want to animate existing real-estate or product photography, test ambitious visual concepts quickly, or produce campaign films without multi-location travel and crew logistics.',
      },
      {
        question: 'Can you maintain brand consistency and real product accuracy?',
        answer:
          'Yes. By starting from your actual property or product imagery and applying human creative direction, editing, and compositing, we keep real-world brand details grounded.',
      },
      {
        question: 'Can AI video be combined with Instagram and LinkedIn distribution?',
        answer:
          'Yes. We regularly deliver 16:9 masters alongside 9:16 Reels and LinkedIn cutdowns, or integrate production directly into a Social Media Management retainer.',
      },
    ],
    relatedServices: [
      {
        href: '/services/video-production',
        label: 'Commercial Video Production',
        description: 'Live-action brand films, product commercials, and 3D Animation.',
      },
      {
        href: '/services/instagram-management',
        label: 'Instagram Management',
        description: 'Turn AI campaign assets into ongoing Reels and social growth.',
      },
      {
        href: '/services/social-media-management',
        label: 'Social Media Management',
        description: 'Pair creative production with monthly channel management.',
      },
    ],
  },
}

export const SERVICE_HUB_CARDS = [
  {
    href: '/services/video-production',
    track: 'Production',
    title: 'Commercial Video, Product Films & 3D Animation',
    description:
      'Brand films, product commercials, 3D animation, and motion graphics crafted for web and campaign launches.',
    ctaLabel: 'Explore Video Production',
  },
  {
    href: '/services/ai-video-production',
    track: 'Production',
    title: 'AI Video Production & Hybrid Visuals',
    description:
      'AI-assisted image-to-video and generative films guided by human creative direction, editing, and sound.',
    ctaLabel: 'Explore AI Video',
  },
  {
    href: '/services/social-media-management',
    track: 'Growth & Social',
    title: 'Social Media Management',
    description:
      'End-to-end content calendars, short-form production, and consistent publishing across Instagram and LinkedIn.',
    ctaLabel: 'Explore Social Management',
  },
  {
    href: '/services/instagram-management',
    track: 'Growth & Social',
    title: 'Instagram Management & Reels',
    description:
      'Reels-first vertical storytelling, cohesive visual grids, and campaign cutdowns built for attention.',
    ctaLabel: 'Explore Instagram Management',
  },
  {
    href: '/services/linkedin-management',
    track: 'Growth & Social',
    title: 'LinkedIn Management for B2B & Founders',
    description:
      'Authoritative company page content, visual carousels, and executive storytelling for B2B credibility.',
    ctaLabel: 'Explore LinkedIn Management',
  },
] as const
