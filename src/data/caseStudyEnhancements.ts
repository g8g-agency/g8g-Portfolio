export interface CaseStudyServiceLink {
  label: string
  description: string
  href: string
}

export interface CaseStudyFAQ {
  question: string
  answer: string
}

export interface CaseStudyStoryStage {
  key: 'overview' | 'challenge' | 'strategy' | 'execution' | 'outcome'
  heading: string
  summary: string
  pills?: string[]
  frameTime: number
  imageAlt: string
}

export interface CaseStudyClientLogo {
  src: string
  alt: string
  invertOnLight?: boolean
}

export interface CaseStudyEnhancement {
  slug: string
  seoTitle: string
  seoDescription: string
  heroHeadline: string
  heroSummary: string
  serviceType: string
  location?: string
  clientLogo: CaseStudyClientLogo
  leftEyebrow: string
  leftTitle: string
  leftIntro: string
  storyStages: CaseStudyStoryStage[]
  overview: {
    subject: string
    requirement: string
    responsibility: string
    deliverableSummary: string
  }
  creativeChallenge: string
  creativeStrategy: string[]
  productionExecution: string[]
  creativeOutcome: string
  relevantServices: CaseStudyServiceLink[]
  faqs: CaseStudyFAQ[]
  nextSlug: string
  prevSlug: string
  nextTeaser: string
}

export const CASE_STUDY_ENHANCEMENTS: Record<string, CaseStudyEnhancement> = {
  giordano: {
    slug: 'giordano',
    seoTitle: 'Premium Watch Advertisement for Giordano | G8G Media',
    seoDescription:
      'Commercial watch advertisement by G8G Media for Giordano, crafted with high-contrast cinematography, commercial editing, and refined product storytelling.',
    heroHeadline: 'Premium Watch Advertisement for Giordano.',
    heroSummary:
      'A 33-second commercial product film crafted by G8G Media to showcase Giordano timepiece design through high-contrast visuals, disciplined pacing, and refined color grading.',
    serviceType: 'Commercial Video Production & Product Storytelling',
    clientLogo: {
      src: '/images/logos/giordano.png',
      alt: 'Giordano',
      invertOnLight: true,
    },
    leftEyebrow: 'GIORDANO CAMPAIGN',
    leftTitle: 'A Premium Watch Advertisement',
    leftIntro:
      "A cinematic product advertisement presenting Giordano's watch design, craftsmanship and everyday style.",
    storyStages: [
      {
        key: 'overview',
        heading: 'PROJECT OVERVIEW',
        summary:
          'We created a focused 33-second product advertisement for Giordano, presenting the timepiece through refined visuals and an elevated commercial aesthetic.',
        pills: ['Product Film', 'Creative Direction', 'Commercial Edit'],
        frameTime: 3,
        imageAlt: 'Giordano watch commercial opening frame',
      },
      {
        key: 'challenge',
        heading: 'CREATIVE CHALLENGE',
        summary:
          "To present the watch's dial detailing, metallic finish and on-wrist presence in a short commercial format that feels poised and brand-aligned.",
        frameTime: 9,
        imageAlt: 'Giordano timepiece close-up detail frame',
      },
      {
        key: 'strategy',
        heading: 'CREATIVE STRATEGY & DIRECTION',
        summary:
          "A clean, product-led narrative built around high-contrast lighting, deliberate close-up reveals and steady pacing tailored to the timepiece's form.",
        frameTime: 15,
        imageAlt: 'Giordano high-contrast watch framing',
      },
      {
        key: 'execution',
        heading: 'PRODUCTION & EXECUTION',
        summary:
          'Directed commercial editing and controlled color grading across every cut to deliver a crisp 16:9 1080p HD product advertisement master.',
        pills: ['Commercial Editing', 'Color Grading', '16:9 HD Master'],
        frameTime: 22,
        imageAlt: 'Giordano commercial grading and edit frame',
      },
      {
        key: 'outcome',
        heading: 'CREATIVE OUTCOME',
        summary:
          "A polished 33-second product film that showcases Giordano's watch design and build quality, ready for digital storefronts and brand campaigns.",
        frameTime: 28,
        imageAlt: 'Giordano final product showcase frame',
      },
    ],
    overview: {
      subject:
        'Giordano is an established lifestyle and timepiece brand whose watches balance everyday wearability with refined dial and case detailing.',
      requirement:
        'The campaign called for a focused product advertisement capable of communicating craftsmanship and wrist presence within a concise commercial runtime.',
      responsibility:
        'G8G Media handled creative direction, commercial editing, color grading, and final 16:9 master delivery.',
      deliverableSummary: '16:9 Product Advertisement Master (0:33 · 1080p HD)',
    },
    creativeChallenge:
      'Timepiece advertising must hold viewer attention immediately while allowing dial textures, metallic reflections, and proportions to read clearly on screen. Rather than relying on heavy narration, the creative objective was to let visual rhythm and lighting carry the product story.',
    creativeStrategy: [
      'Built a high-contrast visual treatment designed to separate metallic surfaces and watch contours cleanly from darker framing.',
      'Structured the 33-second pacing around deliberate close-up reveals and smooth editorial transitions so every beat reinforces product polish.',
    ],
    productionExecution: [
      'Directed a cohesive commercial edit tailored to showcase silhouette, dial craftsmanship, and lifestyle appeal in a tight 0:33 runtime.',
      'Applied controlled color grading to maintain consistent skin, metal, and shadow tones across every cut of the 16:9 master.',
    ],
    creativeOutcome:
      'The finished 33-second film gives Giordano a polished product advertisement suited for digital brand showcases, campaign landing pages, and commercial video placements where concise visual authority matters.',
    relevantServices: [
      {
        label: 'Video Production',
        description: 'Commercial product films and high-craft brand advertisements.',
        href: '/services/video-production',
      },
      {
        label: 'Content Creation',
        description: 'Visual storytelling built for digital storefronts and campaigns.',
        href: '/contact?service=content-creation',
      },
      {
        label: 'Digital Campaigns',
        description: 'Campaign-ready creative assets tailored to audience channels.',
        href: '/contact?service=digital-campaigns',
      },
    ],
    faqs: [
      {
        question: 'What type of video did G8G Media create for Giordano?',
        answer:
          'G8G Media created a 33-second 16:9 commercial product advertisement highlighting Giordano watch craftsmanship through high-contrast visuals and refined pacing.',
      },
      {
        question: 'What production services were involved in the Giordano project?',
        answer:
          'The project centered on creative direction, commercial editing, and color grading to deliver a 1080p HD advertisement master.',
      },
    ],
    nextSlug: 'welcome-hotel-by-itc',
    prevSlug: 'nexa-audio-commercial',
    nextTeaser:
      'A high-contrast watch commercial pairing product aesthetics with disciplined editorial pacing.',
  },

  'welcome-hotel-by-itc': {
    slug: 'welcome-hotel-by-itc',
    seoTitle: 'AI-Powered Hotel Advertisement for Welcome Hotel by ITC, Bodh Gaya | G8G Media',
    seoDescription:
      'AI-assisted hotel advertisement created by G8G Media for Welcome Hotel by ITC in Bodh Gaya, Bihar, combining creative direction and AI visual storytelling.',
    heroHeadline: 'AI-Assisted Hotel Advertising Film for Welcome Hotel by ITC.',
    heroSummary:
      'An AI-assisted hospitality commercial produced by G8G Media for Welcome Hotel by ITC in Bodh Gaya, Bihar, India, uniting creative direction and AI-powered visual creation.',
    serviceType: 'AI Video Creation & Hospitality Advertising',
    location: 'Bodh Gaya, Bihar, India',
    clientLogo: {
      src: '/images/logos/welcome-hotel-itc.png',
      alt: 'Welcome Hotel by ITC',
    },
    leftEyebrow: 'WELCOME HOTEL BY ITC',
    leftTitle: 'AI-Assisted Hospitality Film',
    leftIntro:
      'An AI-assisted advertising film presenting Welcome Hotel by ITC in Bodh Gaya, Bihar through cohesive visual storytelling.',
    storyStages: [
      {
        key: 'overview',
        heading: 'PROJECT OVERVIEW',
        summary:
          'G8G Media produced a 1:02 AI-assisted advertising video for Welcome Hotel by ITC in Bodh Gaya, Bihar, India.',
        pills: ['AI Video Creation', 'Creative Direction', '16:9 HD Master'],
        frameTime: 4,
        imageAlt: 'Welcome Hotel by ITC Bodh Gaya opening frame',
      },
      {
        key: 'challenge',
        heading: 'CREATIVE CHALLENGE',
        summary:
          'To express the warmth, architectural calm and hospitality atmosphere of the Bodh Gaya property in a flowing commercial rather than a static slideshow.',
        frameTime: 15,
        imageAlt: 'Welcome Hotel by ITC hospitality atmosphere frame',
      },
      {
        key: 'strategy',
        heading: 'CREATIVE STRATEGY & DIRECTION',
        summary:
          'Framed the narrative around guest perspective and sense of place, pairing AI-powered visual creation with disciplined creative direction.',
        frameTime: 28,
        imageAlt: 'Welcome Hotel by ITC visual direction frame',
      },
      {
        key: 'execution',
        heading: 'PRODUCTION & EXECUTION',
        summary:
          'Developed the 62-second commercial sequence and executed AI-assisted video creation and editorial assembly into a clean 1080p HD master.',
        pills: ['AI-Assisted Visuals', 'Creative Direction', '1:02 Film'],
        frameTime: 41,
        imageAlt: 'Welcome Hotel by ITC production sequence frame',
      },
      {
        key: 'outcome',
        heading: 'CREATIVE OUTCOME',
        summary:
          'A cohesive promotional film equipping Welcome Hotel by ITC in Bodh Gaya with a versatile hospitality asset for digital brand storytelling.',
        frameTime: 53,
        imageAlt: 'Welcome Hotel by ITC closing visual frame',
      },
    ],
    overview: {
      subject:
        'Welcome Hotel by ITC is a hospitality property located in Bodh Gaya, Bihar, India, welcoming leisure travelers and guests visiting the region.',
      requirement:
        'The project required a promotional advertising film that could express the atmosphere and hospitality identity of the Bodh Gaya property in a cohesive visual narrative.',
      responsibility:
        'G8G Media led creative direction, AI-assisted visual creation, narrative assembly, and delivery of the 16:9 advertising master.',
      deliverableSummary: '16:9 Advertising Video Master (1:02 · 1080p HD)',
    },
    creativeChallenge:
      'Hospitality films need to convey warmth, architectural calm, and sense of place without feeling like a static slideshow. The creative objective was to shape a cohesive 62-second narrative for Welcome Hotel by ITC in Bodh Gaya using AI-assisted visual workflows grounded in clear brand storytelling.',
    creativeStrategy: [
      'Framed the film around hospitality atmosphere and guest perspective so each visual beat feels welcoming and intentional.',
      'Used AI-assisted visual creation alongside structured creative direction to maintain tonal continuity across the 1:02 runtime.',
    ],
    productionExecution: [
      'Developed the creative direction and scene sequence specifically for a 1:02 hospitality commercial structure.',
      'Executed AI-assisted video creation and editorial assembly to produce a clean 16:9 1080p HD advertising master.',
    ],
    creativeOutcome:
      'The completed advertising film equips Welcome Hotel by ITC in Bodh Gaya with a versatile promotional asset for digital brand storytelling, hospitality showcases, and campaign distribution.',
    relevantServices: [
      {
        label: 'AI Video Creation',
        description: 'AI-assisted visual storytelling for hospitality and brand campaigns.',
        href: '/contact?service=ai-video-creation',
      },
      {
        label: 'Video Production',
        description: 'Commercial direction and promotional film finishing.',
        href: '/services/video-production',
      },
      {
        label: 'Brand Strategy & Digital Growth',
        description: 'Positioning and digital content planning for modern brands.',
        href: '/contact?service=brand-strategy',
      },
    ],
    faqs: [
      {
        question: 'Where is the featured Welcome Hotel by ITC property located?',
        answer:
          'The featured Welcome Hotel by ITC property is located in Bodh Gaya, Bihar, India.',
      },
      {
        question: 'How was the Welcome Hotel by ITC advertising video produced?',
        answer:
          'G8G Media produced the 1:02 commercial using creative direction and AI-assisted video creation to build a cohesive hospitality narrative.',
      },
    ],
    nextSlug: 'the-shawarma-factory',
    prevSlug: 'giordano',
    nextTeaser:
      'AI-powered visual storytelling crafted for hospitality in Bodh Gaya, Bihar.',
  },

  'the-shawarma-factory': {
    slug: 'the-shawarma-factory',
    seoTitle: 'AI Food-Review Promotional Video for The Shawarma Factory, Bodh Gaya | G8G Media',
    seoDescription:
      'AI-powered food-review advertisement by G8G Media for The Shawarma Factory in Bodh Gaya, Bihar, blending an AI-generated reviewer concept with real outlet footage.',
    heroHeadline: 'AI-Powered Food-Review Advertisement for The Shawarma Factory.',
    heroSummary:
      'A 2:39 promotional film produced by G8G Media for The Shawarma Factory in Bodh Gaya, Bihar, combining an AI-generated food-review concept with real footage from the restaurant.',
    serviceType: 'AI Video Creation & Live-Action Integration',
    location: 'Bodh Gaya, Bihar, India',
    clientLogo: {
      src: '/images/logos/the-shawarma-factory.png',
      alt: 'The Shawarma Factory',
    },
    leftEyebrow: 'THE SHAWARMA FACTORY',
    leftTitle: 'AI Food-Review Advertisement',
    leftIntro:
      'A promotional food-review ad for The Shawarma Factory in Bodh Gaya, blending an AI-generated reviewer concept with real outlet footage.',
    storyStages: [
      {
        key: 'overview',
        heading: 'PROJECT OVERVIEW',
        summary:
          'G8G Media created a 2:39 AI-powered food-review advertisement for The Shawarma Factory in Bodh Gaya, Bihar, India.',
        pills: ['AI Video Creation', 'Real Outlet Footage', '16:9 HD Master'],
        frameTime: 8,
        imageAlt: 'The Shawarma Factory Bodh Gaya opening frame',
      },
      {
        key: 'challenge',
        heading: 'CREATIVE CHALLENGE',
        summary:
          'To move beyond standard menu clips by creating an engaging food-review format that still showcases authentic dishes and the real Bodh Gaya outlet.',
        frameTime: 36,
        imageAlt: 'The Shawarma Factory food showcase frame',
      },
      {
        key: 'strategy',
        heading: 'CREATIVE STRATEGY & DIRECTION',
        summary:
          'Paired an AI-generated food-review presenter concept—used strictly as a creative ad format—with real footage filmed at and around the restaurant.',
        frameTime: 72,
        imageAlt: 'The Shawarma Factory AI concept and real footage blend',
      },
      {
        key: 'execution',
        heading: 'PRODUCTION & EXECUTION',
        summary:
          'Generated AI presenter segments and integrated live-action outlet footage through editorial pacing across the 2:39 1080p HD master.',
        pills: ['AI Presenter Concept', 'Live-Action Integration', '2:39 Film'],
        frameTime: 108,
        imageAlt: 'The Shawarma Factory outlet footage integration frame',
      },
      {
        key: 'outcome',
        heading: 'CREATIVE OUTCOME',
        summary:
          'A distinctive food-and-beverage promotional film introducing The Shawarma Factory in Bodh Gaya across social video and digital channels.',
        frameTime: 140,
        imageAlt: 'The Shawarma Factory final commercial frame',
      },
    ],
    overview: {
      subject:
        'The Shawarma Factory is a food and beverage outlet located in Bodh Gaya, Bihar, India.',
      requirement:
        'The campaign needed an engaging promotional format capable of highlighting the outlet’s atmosphere and food preparation in a relatable style.',
      responsibility:
        'G8G Media conceived the AI food-review advertising format, generated the AI presenter segments, integrated real restaurant footage, and delivered the 16:9 master.',
      deliverableSummary: '16:9 Promotional Advertisement Master (2:39 · 1080p HD)',
    },
    creativeChallenge:
      'Standard menu videos often struggle to hold viewer attention past the opening seconds. The creative objective was to pair the familiarity of a food-review video format with authentic visuals of The Shawarma Factory in Bodh Gaya—using an AI-generated reviewer concept blended seamlessly with real-world outlet footage.',
    creativeStrategy: [
      'Designed an AI-generated food-review narrative structure (clearly framed as a creative advertising concept rather than a real customer review) to guide viewers through the outlet.',
      'Anchored the AI presenter segments with real footage captured at and around the restaurant so the dishes, counter energy, and setting remain authentic.',
    ],
    productionExecution: [
      'Produced AI-assisted reviewer sequences tailored to the tone and pacing of a conversational food-review ad.',
      'Integrated real-world restaurant footage through editorial compositing and pacing across the 2:39 1080p HD master.',
    ],
    creativeOutcome:
      'The resulting 2:39 promotional film gives The Shawarma Factory a distinctive food-and-beverage advertisement that introduces the Bodh Gaya outlet, showcases real dishes, and works across social video and digital promotions.',
    relevantServices: [
      {
        label: 'AI Video Creation',
        description: 'AI-generated creative concepts paired with real brand footage.',
        href: '/contact?service=ai-video-creation',
      },
      {
        label: 'Content Creation',
        description: 'Engaging promotional content tailored for F&B and retail outlets.',
        href: '/contact?service=content-creation',
      },
      {
        label: 'Social Media Management',
        description: 'Consistent publishing and short-form storytelling for social channels.',
        href: '/contact?service=social-media-management',
      },
    ],
    faqs: [
      {
        question: 'Where is The Shawarma Factory located?',
        answer:
          'The Shawarma Factory is a restaurant outlet located in Bodh Gaya, Bihar, India.',
      },
      {
        question: 'How did G8G Media combine AI and real footage for The Shawarma Factory?',
        answer:
          'G8G Media created an AI-generated food-review concept as a creative advertising device and blended it with real footage filmed at and around the Bodh Gaya outlet.',
      },
    ],
    nextSlug: 'make-your-trip',
    prevSlug: 'welcome-hotel-by-itc',
    nextTeaser:
      'An AI-generated food-review concept blended with real restaurant footage in Bodh Gaya.',
  },

  'make-your-trip': {
    slug: 'make-your-trip',
    seoTitle: 'Promotional Video for Make Your Trip — Travel Planning Platform | G8G Media',
    seoDescription:
      'Promotional advertising video created by G8G Media for Make Your Trip, presenting its travel-planning platform and affordable trip options through visual storytelling.',
    heroHeadline: 'Promotional Advertising Video for Make Your Trip.',
    heroSummary:
      'A 1:05 promotional film crafted by G8G Media to introduce Make Your Trip—a travel-planning platform built around accessible, affordable trip discovery.',
    serviceType: 'Promotional Video Production & Motion UI Overlays',
    clientLogo: {
      src: '/images/logos/make-your-trip.png',
      alt: 'Make Your Trip',
    },
    leftEyebrow: 'MAKE YOUR TRIP',
    leftTitle: 'Travel Platform Promotional Film',
    leftIntro:
      'A 65-second promotional video presenting Make Your Trip and its focus on helping travelers plan affordable trips.',
    storyStages: [
      {
        key: 'overview',
        heading: 'PROJECT OVERVIEW',
        summary:
          'G8G Media created a 1:05 promotional advertising video introducing the Make Your Trip travel-planning platform and app.',
        pills: ['Promotional Film', 'Narrative Editing', 'Motion UI Overlays'],
        frameTime: 4,
        imageAlt: 'Make Your Trip promotional video opening frame',
      },
      {
        key: 'challenge',
        heading: 'CREATIVE CHALLENGE',
        summary:
          'To communicate trip-planning utility and affordable travel discovery clearly in 65 seconds without overwhelming viewers with dense interface screens.',
        frameTime: 16,
        imageAlt: 'Make Your Trip travel discovery visual frame',
      },
      {
        key: 'strategy',
        heading: 'CREATIVE STRATEGY & DIRECTION',
        summary:
          'Combined approachable travel storytelling with clean motion UI overlays so viewers immediately connect the platform experience with real trip planning.',
        frameTime: 29,
        imageAlt: 'Make Your Trip motion UI storytelling frame',
      },
      {
        key: 'execution',
        heading: 'PRODUCTION & EXECUTION',
        summary:
          'Crafted the 1:05 edit with narrative pacing and motion UI overlays, delivering a clean 16:9 1080p HD promotional video master.',
        pills: ['Narrative Editing', 'Motion UI Overlays', '16:9 HD Master'],
        frameTime: 43,
        imageAlt: 'Make Your Trip interface overlay frame',
      },
      {
        key: 'outcome',
        heading: 'CREATIVE OUTCOME',
        summary:
          'A clear, reusable brand introduction suited for website hero sections, digital campaigns and social video placements.',
        frameTime: 56,
        imageAlt: 'Make Your Trip closing promotional frame',
      },
    ],
    overview: {
      subject:
        'Make Your Trip is a travel-planning platform and application focused on helping travelers plan trips and explore affordable travel options.',
      requirement:
        'The platform needed a clear promotional video that could communicate its travel-planning utility and accessible value proposition to prospective travelers.',
      responsibility:
        'G8G Media handled narrative editing, motion UI overlays, visual pacing, and final 16:9 promotional master delivery.',
      deliverableSummary: '16:9 Promotional Video Master (1:05 · 1080p HD)',
    },
    creativeChallenge:
      'Digital travel platforms often have multiple features to explain in a short window. The creative objective was to translate Make Your Trip’s trip-planning experience into an approachable 65-second promotional story without overwhelming viewers with dense interface screens.',
    creativeStrategy: [
      'Combined aspirational travel visuals with clean motion UI overlays to connect the feeling of planning a trip with the platform interface.',
      'Structured the narrative edit around clarity and affordability so first-time viewers immediately understand what Make Your Trip offers.',
    ],
    productionExecution: [
      'Assembled the 1:05 promotional film using narrative editing tailored to a clear beginning, feature showcase, and call to explore.',
      'Integrated motion UI overlays to highlight travel-planning flows cleanly inside the 16:9 1080p HD master.',
    ],
    creativeOutcome:
      'The finished promotional video provides Make Your Trip with a clear, reusable brand introduction suited for website hero sections, digital campaigns, and social video placements.',
    relevantServices: [
      {
        label: 'Video Production',
        description: 'Promotional brand and product films structured for clear storytelling.',
        href: '/services/video-production',
      },
      {
        label: 'Digital Campaigns',
        description: 'Campaign-ready video assets for digital platforms and launches.',
        href: '/contact?service=digital-campaigns',
      },
      {
        label: 'Content Creation',
        description: 'Visual storytelling and motion-enhanced digital product content.',
        href: '/contact?service=content-creation',
      },
    ],
    faqs: [
      {
        question: 'What did G8G Media create for Make Your Trip?',
        answer:
          'G8G Media created a 1:05 16:9 promotional advertising video introducing the Make Your Trip travel-planning platform and its focus on affordable travel options.',
      },
      {
        question: 'What production techniques were used in the Make Your Trip video?',
        answer:
          'The promotional video was produced using narrative editing and motion UI overlays to present the travel-planning experience clearly.',
      },
    ],
    nextSlug: 'nexa-audio-commercial',
    prevSlug: 'the-shawarma-factory',
    nextTeaser:
      'A promotional platform film combining narrative editing and motion UI overlays for travel discovery.',
  },

  'nexa-audio-commercial': {
    slug: 'nexa-audio-commercial',
    seoTitle: 'AI Image-to-Video Real Estate Marketing Film for Billionaire Rubaab | G8G Media',
    seoDescription:
      'Real-estate promotional video by G8G Media for Billionaire Rubaab, using AI image-to-video motion and VFX compositing on actual property photography.',
    heroHeadline: 'AI Image-to-Video Real Estate Presentation for Billionaire Rubaab.',
    heroSummary:
      'A 1:09 real-estate promotional video produced by G8G Media for Billionaire Rubaab, transforming actual property images into realistic moving visual sequences.',
    serviceType: 'AI Image-to-Video & Real Estate Video Marketing',
    clientLogo: {
      src: '/images/logos/billionaire-rubaab.png',
      alt: 'Billionaire Rubaab',
    },
    leftEyebrow: 'BILLIONAIRE RUBAAB',
    leftTitle: 'AI Image-to-Video Property Film',
    leftIntro:
      'A real-estate promotional video transforming actual property photographs for Billionaire Rubaab into fluid, realistic moving visuals.',
    storyStages: [
      {
        key: 'overview',
        heading: 'PROJECT OVERVIEW',
        summary:
          'G8G Media created a 1:09 real-estate promotional video for Billionaire Rubaab using AI image-to-video motion on actual property images.',
        pills: ['AI Image-to-Video', 'VFX Compositing', '16:9 HD Master'],
        frameTime: 5,
        imageAlt: 'Billionaire Rubaab property presentation opening frame',
      },
      {
        key: 'challenge',
        heading: 'CREATIVE CHALLENGE',
        summary:
          'To bring depth, motion and atmosphere to existing property photography without relying entirely on a conventional on-location film shoot.',
        frameTime: 17,
        imageAlt: 'Billionaire Rubaab exterior property motion frame',
      },
      {
        key: 'strategy',
        heading: 'CREATIVE STRATEGY & DIRECTION',
        summary:
          'Preserved the authenticity of the client’s property images while introducing smooth camera-like motion across architectural exteriors and interiors.',
        frameTime: 30,
        imageAlt: 'Billionaire Rubaab architectural motion frame',
      },
      {
        key: 'execution',
        heading: 'PRODUCTION & EXECUTION',
        summary:
          'Transformed actual property photographs into moving sequences with AI image-to-video workflows and VFX compositing in a 1:09 HD master.',
        pills: ['AI Image-to-Video', 'VFX Compositing', '1:09 Film'],
        frameTime: 44,
        imageAlt: 'Billionaire Rubaab interior visual sequence frame',
      },
      {
        key: 'outcome',
        heading: 'CREATIVE OUTCOME',
        summary:
          'A dynamic real-estate marketing film helping prospective buyers experience Billionaire Rubaab properties visually across digital channels.',
        frameTime: 58,
        imageAlt: 'Billionaire Rubaab final property showcase frame',
      },
    ],
    overview: {
      subject:
        'Billionaire Rubaab is a real-estate marketing brand showcasing residential and property developments to prospective buyers.',
      requirement:
        'The project required a dynamic real-estate marketing video built directly from existing photographs of the properties rather than a conventional full-scale on-location film shoot.',
      responsibility:
        'G8G Media applied AI image-to-video techniques and VFX compositing to actual property imagery, delivering a 16:9 promotional video master.',
      deliverableSummary: '16:9 Promotional Video Master (1:09 · 1080p HD)',
    },
    creativeChallenge:
      'Static property photographs rarely convey spatial depth or atmosphere on video platforms. The creative objective was to turn Billionaire Rubaab’s actual property images into fluid, realistic moving visuals capable of holding attention in a real-estate advertising format.',
    creativeStrategy: [
      'Preserved the authenticity of the actual property photography while introducing controlled camera-like motion through AI image-to-video generation.',
      'Paced the 1:09 sequence to move smoothly across architectural exteriors, interior details, and property highlights.',
    ],
    productionExecution: [
      'Transformed actual property images into cohesive moving shots using AI image-to-video workflows.',
      'Refined transitions, framing, and visual continuity through VFX compositing for final 16:9 1080p HD delivery.',
    ],
    creativeOutcome:
      'The finished video gives Billionaire Rubaab a dynamic real-estate presentation that helps prospective buyers experience property spaces visually across digital listings, presentations, and advertising channels.',
    relevantServices: [
      {
        label: 'AI Video Creation',
        description: 'AI image-to-video motion crafted from existing brand and property photography.',
        href: '/contact?service=ai-video-creation',
      },
      {
        label: 'Video Production',
        description: 'Commercial and real-estate promotional films shaped for digital buyers.',
        href: '/services/video-production',
      },
      {
        label: 'Digital Campaigns',
        description: 'Creative campaign assets built for property and brand launches.',
        href: '/contact?service=digital-campaigns',
      },
    ],
    faqs: [
      {
        question: 'How was the Billionaire Rubaab real-estate video produced?',
        answer:
          'G8G Media transformed actual property images provided for Billionaire Rubaab into moving visual sequences using AI image-to-video techniques and VFX compositing.',
      },
      {
        question: 'What was the final deliverable for Billionaire Rubaab?',
        answer:
          'The project delivered a 1:09 16:9 1080p HD promotional video master designed for real-estate marketing and digital buyer presentations.',
      },
    ],
    nextSlug: 'giordano',
    prevSlug: 'make-your-trip',
    nextTeaser:
      'Real-estate promotional presentation built by animating actual property photography with AI image-to-video.',
  },
}

export const PUBLISHED_CASE_STUDY_ORDER = [
  'giordano',
  'welcome-hotel-by-itc',
  'the-shawarma-factory',
  'make-your-trip',
  'nexa-audio-commercial',
] as const
