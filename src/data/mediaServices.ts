export interface ServiceItem {
  id: string
  slug: string
  anchorId: string
  track: 'production' | 'strategy'
  number: string
  title: string
  headline: string
  shortDesc: string
  deliverables: string[]
  iconName: 'Film' | 'Lightbulb' | 'Megaphone' | 'Rocket' | 'Video' | 'Clapperboard'
}

export interface ProcessStep {
  number: string
  title: string
  subtitle: string
  description: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const mediaServices: ServiceItem[] = [
  {
    id: 'brand-films-commercials',
    slug: 'brand-films',
    anchorId: 'production',
    track: 'production',
    number: '01',
    title: 'Brand Films & Commercials',
    headline: 'Narrative films and campaign spots built for attention and recall.',
    shortDesc:
      'From hospitality sanctuaries and architectural landmarks to product-led commercial concepts, we direct and edit films that communicate positioning with cinematic restraint.',
    deliverables: [
      'Master brand film or commercial cut',
      'Campaign hook variations',
      'Aspect-ratio adaptations for web and social',
    ],
    iconName: 'Video',
  },
  {
    id: 'product-videos-explainers',
    slug: 'product-demos',
    anchorId: 'product-demos',
    track: 'production',
    number: '02',
    title: 'Product Videos & Explainers',
    headline: 'Make physical craft and digital workflows clear at a glance.',
    shortDesc:
      'We pair studio framing, macro detail, motion UI overlays, and concise scripting to show how a product looks, feels, and works—without dry walkthroughs.',
    deliverables: [
      'Product showcase or explainer cut',
      'Feature spotlight clips',
      'Script and storyboard alignment',
    ],
    iconName: 'Film',
  },
  {
    id: 'cgi-animation',
    slug: 'motion-graphics',
    anchorId: 'cgi-ai',
    track: 'production',
    number: '03',
    title: '3D Animation & Motion Graphics',
    headline: 'Visualize what cameras alone cannot capture.',
    shortDesc:
      'Photorealistic 3D Animation, architectural visualization, and kinetic motion graphics bring unbuilt spaces, internal product mechanics, and abstract systems to life.',
    deliverables: [
      '3D animation sequences',
      'Motion graphics & UI overlays',
      'Web hero loops',
    ],
    iconName: 'Lightbulb',
  },
  {
    id: 'ai-video-hybrid',
    slug: 'ai-video',
    anchorId: 'ai-video',
    track: 'production',
    number: '04',
    title: 'AI Video Creation & Hybrid Visuals',
    headline: 'AI-assisted visual generation guided by creative direction.',
    shortDesc:
      'We offer AI video creation as a client-facing capability—combining generative video tools with human art direction, editing, sound, and VFX compositing to explore ambitious concepts efficiently.',
    deliverables: [
      'AI-generated concept films',
      'Hybrid live-action + AI/VFX sequences',
      'Rapid campaign pre-visualization',
    ],
    iconName: 'Rocket',
  },
  {
    id: 'short-form-reels',
    slug: 'short-form',
    anchorId: 'short-form',
    track: 'production',
    number: '05',
    title: 'Short-Form Video & Social Reels',
    headline: 'Vertical storytelling engineered for mobile feeds.',
    shortDesc:
      'We produce 9:16 reels, presenter-led features, and campaign cutdowns built around strong visual openings and clean pacing.',
    deliverables: [
      '9:16 vertical reels',
      'Caption-ready social masters',
      'Multi-hook edit variations',
    ],
    iconName: 'Megaphone',
  },
  {
    id: 'creative-direction',
    slug: 'creative-direction',
    anchorId: 'creative-direction',
    track: 'strategy',
    number: '01',
    title: 'Creative Direction & Scripting',
    headline: 'Clear narrative structure before production begins.',
    shortDesc:
      'We develop campaign concepts, creative treatments, scripts, and visual storyboards so every shoot, render, or edit serves a defined brand objective.',
    deliverables: [
      'Creative treatments',
      'Scripting & storyboarding',
      'Visual identity alignment',
    ],
    iconName: 'Clapperboard',
  },
  {
    id: 'content-strategy',
    slug: 'content-strategy',
    anchorId: 'strategy-social',
    track: 'strategy',
    number: '02',
    title: 'Digital Content Strategy',
    headline: 'Cohesive content planning across formats and channels.',
    shortDesc:
      'Rather than isolated one-off assets, we help structure content pillars, campaign calendars, and multi-format rollouts that build compounding brand presence.',
    deliverables: [
      'Content pillars & messaging',
      'Campaign rollout planning',
      'Format & distribution mapping',
    ],
    iconName: 'Lightbulb',
  },
  {
    id: 'social-management',
    slug: 'social-management',
    anchorId: 'social-management',
    track: 'strategy',
    number: '03',
    title: 'Social Media Management (Instagram & LinkedIn)',
    headline: 'Consistent execution and brand growth on Instagram and LinkedIn.',
    shortDesc:
      'We manage brand presence across Instagram and LinkedIn—turning video assets, reels, carousels, and brand narratives into a steady, cohesive publishing cadence.',
    deliverables: [
      'Instagram & LinkedIn content calendars',
      'Publishing & visual feed curation',
      'Performance-informed creative iteration',
    ],
    iconName: 'Megaphone',
  },
]

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Objectives, Audience & Context',
    description:
      'Align on objectives, audience, brand context, and channel requirements.',
  },
  {
    number: '02',
    title: 'Develop',
    subtitle: 'Treatment, Script & Storyboard',
    description:
      'Prepare the creative treatment, script, and visual storyboard for sign-off.',
  },
  {
    number: '03',
    title: 'Produce',
    subtitle: 'Filming, 3D animation, AI & Post',
    description:
      'Execute filming, 3D Animation, AI-assisted visual creation, editing, color, and sound.',
  },
  {
    number: '04',
    title: 'Deliver',
    subtitle: 'Mastering & Distribution',
    description:
      'Master and export approved deliverables in the agreed formats for launch or ongoing social publishing.',
  },
]

export const serviceFAQs: FAQItem[] = [
  {
    id: 'faq-types',
    question: 'What types of visual content can G8G Media produce?',
    answer:
      'We produce brand films, commercials, product videos, explainers, 3D animations, AI-assisted concept and campaign videos, and vertical 9:16 social reels, supported by creative direction and scripting.',
  },
  {
    id: 'faq-social',
    question: 'Do you manage social media channels on an ongoing basis?',
    answer:
      'Yes. Alongside scoped video production deliverables, G8G Media offers digital content strategy and social media management for Instagram and LinkedIn.',
  },
  {
    id: 'faq-formats',
    question: 'How do you decide between live-action, 3D Animation, and AI-assisted video?',
    answer:
      'We recommend the approach that serves the story and brief best. Live action suits hospitality, food, and human connection; 3D Animation excels for unbuilt architecture and product internals; AI-assisted workflows help visualize ambitious concepts rapidly under creative direction.',
  },
  {
    id: 'faq-milestones',
    question: 'How are review milestones handled?',
    answer:
      'Every production follows four stages—Discover, Develop, Produce, and Deliver—with structured feedback checkpoints before moving from script and storyboard into final mastering.',
  },
  {
    id: 'faq-brief',
    question: 'What should we share when requesting a project brief?',
    answer:
      'Share an overview of your brand or product, your primary goal, target channels (such as website, ads, Instagram, or LinkedIn), any brand guidelines, and your target launch window.',
  },
]
