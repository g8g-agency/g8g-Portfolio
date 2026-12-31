import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    let value = trimmed.slice(eqIndex + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (!process.env[key]) {
      process.env[key] = value
    }
  }
}

type LexicalNode = { [k: string]: unknown; type: string; version: number }

function textNode(text: string, format = 0): LexicalNode {
  return {
    type: 'text',
    version: 1,
    detail: 0,
    format,
    mode: 'normal',
    style: '',
    text,
  }
}

function linkNode(label: string, url: string, newTab = false): LexicalNode {
  return {
    type: 'link',
    version: 3,
    direction: 'ltr',
    format: '',
    indent: 0,
    fields: {
      linkType: 'custom',
      url,
      newTab,
    },
    children: [textNode(label)],
  }
}

function pNode(children: LexicalNode[]): LexicalNode {
  return {
    type: 'paragraph',
    version: 1,
    direction: 'ltr',
    format: '',
    indent: 0,
    textFormat: 0,
    textStyle: '',
    children,
  }
}

function headingNode(tag: 'h2' | 'h3', text: string): LexicalNode {
  return {
    type: 'heading',
    version: 1,
    tag,
    direction: 'ltr',
    format: '',
    indent: 0,
    children: [textNode(text)],
  }
}

function listNode(listType: 'bullet' | 'number', items: LexicalNode[][]): LexicalNode {
  return {
    type: 'list',
    version: 1,
    listType,
    start: 1,
    tag: listType === 'bullet' ? 'ul' : 'ol',
    direction: 'ltr',
    format: '',
    indent: 0,
    children: items.map((children, index) => ({
      type: 'listitem',
      version: 1,
      value: index + 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children,
    })),
  }
}

function blockNode(blockType: string, fields: Record<string, unknown>): LexicalNode {
  return {
    type: 'block',
    version: 2,
    format: '',
    fields: {
      blockType,
      ...fields,
    },
  }
}

async function ensureMediaUpload(
  payload: Awaited<ReturnType<typeof getPayload>>,
  relativePath: string,
  alt: string,
  caption: string,
): Promise<number | null> {
  const existing = await payload.find({
    collection: 'media',
    where: { alt: { equals: alt } },
    limit: 1,
  })
  if (existing.docs[0]?.id !== undefined) {
    return existing.docs[0].id
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN && process.env.ALLOW_LOCAL_MEDIA_SEED !== 'true') {
    console.warn(`BLOB_READ_WRITE_TOKEN not set; skipping media upload for ${relativePath}`)
    return null
  }

  const absolutePath = path.resolve(process.cwd(), relativePath)
  if (!fs.existsSync(absolutePath)) {
    console.warn(`Media file not found, skipping inline block: ${relativePath}`)
    return null
  }

  const created = await payload.create({
    collection: 'media',
    filePath: absolutePath,
    data: {
      alt,
      caption,
    },
  })
  return created.id
}

async function seed() {
  loadEnvLocal()
  const { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })

  const categories = [
    {
      name: 'Brand Strategy',
      slug: 'brand-strategy',
      description: 'Positioning, brand identity systems, and long-term digital presence.',
    },
    {
      name: 'Social Media',
      slug: 'social-media',
      description: 'Instagram and LinkedIn growth systems, Reels strategy, and search-led social marketing.',
    },
    {
      name: 'Video Production',
      slug: 'video-production',
      description: 'Commercial filmmaking, product shoots, and short-form video systems.',
    },
    {
      name: '3D & AI Visuals',
      slug: '3d-ai-visuals',
      description: '3D animation, product visualization, and AI-assisted visual workflows.',
    },
  ]

  let socialMediaId: number | null = null

  for (const cat of categories) {
    const existing = await payload.find({
      collection: 'blog-categories',
      where: { slug: { equals: cat.slug } },
      limit: 1,
    })
    if (existing.docs[0]) {
      if (cat.slug === 'social-media') socialMediaId = existing.docs[0].id
    } else {
      const created = await payload.create({
        collection: 'blog-categories',
        data: cat,
      })
      if (cat.slug === 'social-media') socialMediaId = created.id
    }
  }

  if (socialMediaId === null) {
    throw new Error('Failed to resolve Social Media category ID.')
  }

  const searchSetupMediaId = await ensureMediaUpload(
    payload,
    'public/images/blog/instagram-search-optimization-indian-studio.webp',
    'Team reviewing Instagram search optimization and local business profile strategy on a laptop',
    'Structuring your Instagram Name field and bio for local search intent.',
  )

  const reelsProductionMediaId = await ensureMediaUpload(
    payload,
    'public/images/blog/instagram-reels-strategy-2027-production.webp',
    'Compact cinema camera and warm key light set up for Instagram reels strategy 2027 video shoot',
    'Search-led Reels production built for watch time, saves, and DM shares.',
  )

  const whatsappMediaId = await ensureMediaUpload(
    payload,
    'public/images/blog/whatsapp-automation-for-business-india.webp',
    'Business owner checking WhatsApp automation for business enquiries on smartphone at café counter',
    'Turning Instagram profile visits into fast WhatsApp enquiries.',
  )

  const slug = 'instagram-seo-2027-indian-small-business'

  const existingPost = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const children: LexicalNode[] = [
    pNode([
      textNode(
        'You post a Reel on Monday. You upload a clean carousel on Wednesday. By Friday, you have spent hours filming, editing, and picking trending audio—only to get a handful of likes from friends and zero paying customers.',
      ),
    ]),
    pNode([
      textNode(
        'If you run a salon in Bengaluru, a dental clinic in Jaipur, a café in Pune, or a strength gym in Indore, this frustration is familiar. The issue is rarely your service quality. The issue is that your content is built for random entertainment instead of ',
      ),
      textNode('Instagram SEO 2027', 1),
      textNode(
        '—where buyers actively search for businesses like yours on both Instagram Search and Google.',
      ),
    ]),
    pNode([
      textNode('In this guide, you will learn how '),
      textNode('Instagram marketing for small business India', 1),
      textNode(
        ' has shifted toward search intent, how to structure your profile, captions, and Reels so local buyers find you first, and how to turn those profile visits into real WhatsApp enquiries without burning ₹20,000 a month on trial-and-error ads.',
      ),
    ]),

    headingNode('h2', 'What is Instagram SEO and why it matters in 2027'),
    pNode([
      textNode('Instagram search optimization', 1),
      textNode(
        ' is the practice of shaping your profile, captions, on-screen text, and video topics so Instagram’s search system understands exactly what you sell, who you serve, and which city or neighbourhood you operate in.',
      ),
    ]),
    pNode([
      textNode(
        'For years, Indian businesses treated Instagram like a digital brochure or a lottery ticket for viral views. In 2027, buyer behaviour looks completely different:',
      ),
    ]),
    listNode('bullet', [
      [
        textNode(
          'People open Instagram to search "keratin treatment Koregaon Park", "best sourdough cafe Bandra", or "physiotherapy clinic South Delhi" before they ever book.',
        ),
      ],
      [
        textNode(
          'Instead of scrolling passively, high-intent customers type specific problems, services, and locations directly into the search bar.',
        ),
      ],
      [
        textNode(
          'A business with 1,500 targeted followers that ranks for local search queries will consistently outperform a page with 25,000 passive followers who only watch memes.',
        ),
      ],
    ]),
    pNode([
      textNode('When you focus on '),
      textNode('how to get customers from Instagram', 1),
      textNode(
        ', search visibility gives you compounding returns. A single well-optimised Reel or post can bring enquiries for months, not just 24 hours. Explore our ',
      ),
      linkNode('Instagram management and growth services', '/services/instagram-management'),
      textNode(' to see how we structure search-first accounts.'),
    ]),

    headingNode('h2', 'Instagram is now a search engine (posts appear on Google)'),
    pNode([
      textNode('One of the biggest shifts in '),
      textNode('Instagram SEO 2027', 1),
      textNode(
        ' is that your content no longer lives only inside the Instagram app. Public professional accounts are increasingly indexed by Google, meaning your Reels, carousels, and profile bio can appear directly in Google search results alongside websites and Google Business Profiles.',
      ),
    ]),
    pNode([textNode('Think about what this means for an Indian local business:')]),
    listNode('bullet', [
      [
        textNode(
          'When someone searches "bridal makeup artist in Chandigarh" or "affordable gym near Indiranagar" on Google, Google does not only show websites. It surfaces relevant Instagram profiles and public posts that match the query clearly.',
        ),
      ],
      [
        textNode(
          'If your Instagram bio says "Creating magic since 2021 ✨ DM for collabs", neither Instagram Search nor Google knows what you actually do.',
        ),
      ],
      [
        textNode(
          'If your bio, captions, and alt text clearly state your service, city, and starting price or booking method, you give both platforms clear signals to rank you.',
        ),
      ],
    ]),
    pNode([
      textNode('At '),
      textNode('G8G Media', 1),
      textNode(
        ', we treat every Instagram account as a searchable storefront—aligning visual storytelling with clean search structure so brands show up where buyers are already looking.',
      ),
    ]),

    headingNode('h2', 'The 5-hashtag limit: what changed'),
    pNode([
      textNode(
        'Remember when businesses pasted 25 to 30 hashtags at the bottom of every post—often hidden under five lines of dots? That era is over.',
      ),
    ]),
    pNode([
      textNode('Instagram’s shift toward a '),
      textNode('5-hashtag limit', 1),
      textNode(
        ' and stricter spam filtering means stuffing 30 broad tags like #instagood, #viral, #trendingindia, and #explorepage does nothing to bring local buyers. Worse, irrelevant hashtags confuse the algorithm about what your business actually offers.',
      ),
    ]),
    listNode('bullet', [
      [
        textNode('Use 3 to 5 specific hashtags maximum', 1),
        textNode(' per post, placed neatly at the end of your caption.'),
      ],
      [
        textNode('Mix service + location + niche intent', 1),
        textNode(' (for example: #KeratinTreatmentPune, #DentalImplantsJaipur, or #IndiranagarCafes).'),
      ],
      [
        textNode('Let your caption and spoken words carry the primary keywords.', 1),
        textNode(' Hashtags now act as secondary category labels, not your main discovery engine.'),
      ],
    ]),

    headingNode('h2', 'Step 1: Keywords in name field and bio (with Indian examples)'),
    ...(searchSetupMediaId
      ? [
          blockNode('editorialImage', {
            image: searchSetupMediaId,
            altOverride:
              'Team reviewing Instagram search optimization and local business profile strategy on a laptop',
            caption: 'Structuring your Instagram Name field and bio for local search intent.',
            aspect: '16/9',
            isIllustrative: false,
          }),
        ]
      : []),
    pNode([
      textNode('Your '),
      textNode('Name field', 1),
      textNode(
        ' (the bold line inside your profile, separate from your @handle) is the single highest-weight search field on Instagram. Most Indian business owners waste it by writing only their brand name—or adding decorative fonts that search engines cannot read.',
      ),
    ]),
    headingNode('h3', 'How to format your Name field'),
    pNode([
      textNode('Use the formula: '),
      textNode('Brand Name | Primary Service + City', 1),
    ]),
    listNode('bullet', [
      [textNode('Salon:', 1), textNode(' Aura Studio | Hair & Skin Salon, Pune')],
      [textNode('Dental Clinic:', 1), textNode(' SmileCraft | Dentist & Aligners, Jaipur')],
      [textNode('Café / Restaurant:', 1), textNode(' Kapi House | Artisanal Café, Bengaluru')],
      [textNode('Gym / Fitness:', 1), textNode(' IronForge | Strength Gym, Indore')],
      [textNode('D2C / Local Brand:', 1), textNode(' Veda Loom | Handloom Sarees, Varanasi')],
    ]),
    headingNode('h3', 'How to write a search-ready Bio (4 lines)'),
    pNode([textNode('Keep your bio scannable, specific, and conversion-focused:')]),
    listNode('number', [
      [textNode('Line 1 (What + Who):', 1), textNode(' Clear service promise with secondary keywords.')],
      [
        textNode('Line 2 (Location + Proof):', 1),
        textNode(
          ' Neighbourhood/city, hours, or transparent starting offer (e.g., "Consultations from ₹499" or "Trial pass ₹299").',
        ),
      ],
      [textNode('Line 3 (Action):', 1), textNode(' Tell them exactly what to do next.')],
      [textNode('Line 4 (Link):', 1), textNode(' Direct WhatsApp click-to-chat link or booking page.')],
    ]),
    blockNode('callout', {
      variant: 'tip',
      title: 'Example Bio (Clinic in Delhi)',
      body: 'Evidence-based skin & hair treatments in GK-1, New Delhi. Dermatologist-led consultations starting at ₹700. Open Tue–Sun, 10 AM – 7 PM. Tap below to book on WhatsApp.',
    }),
    pNode([
      textNode(
        'Avoid fancy Unicode fonts—they look stylish to humans for two seconds, but search crawlers cannot index them properly.',
      ),
    ]),

    headingNode('h2', 'Step 2: Captions written like search results'),
    pNode([
      textNode('Your caption is no longer just a one-liner with emojis. In '),
      textNode('Instagram SEO 2027', 1),
      textNode(
        ', captions function like mini blog intros that help Instagram Search and Google match your post to real customer questions.',
      ),
    ]),
    headingNode('h3', 'The 3-part search caption framework'),
    listNode('number', [
      [
        textNode('Hook Line (First 125 characters):', 1),
        textNode(
          ' Include your main keyword naturally while addressing a real buyer problem (e.g., "Struggling with frizzy hair in Mumbai’s humidity? Here is what actually works for Indian hair.").',
        ),
      ],
      [
        textNode('Value Body (3 to 5 short lines):', 1),
        textNode(
          ' Explain the process, what is included, typical pricing context in rupees (where transparent), or who it is best for. Use plain, everyday English that matches how customers actually type.',
        ),
      ],
      [
        textNode('Clear Next Step + 3–5 Hashtags:', 1),
        textNode(
          ' End with a direct action ("Save this before your next salon visit" or "Message TRIAL on WhatsApp to book your ₹299 session").',
        ),
      ],
    ]),
    headingNode('h3', 'Do not ignore Alt Text and File Names'),
    pNode([
      textNode('Before publishing any carousel or photo post, open '),
      textNode('Advanced Settings → Write Alt Text', 1),
      textNode(
        '. Write one clear sentence describing the visual using natural keywords (for example: "Hair stylist applying botanical keratin treatment at a Pune salon"). Keep it honest and descriptive—never stuff keywords.',
      ),
    ]),

    headingNode('h2', 'Step 3: Reels strategy 2027 (watch time, saves, shares)'),
    ...(reelsProductionMediaId
      ? [
          blockNode('editorialImage', {
            image: reelsProductionMediaId,
            altOverride:
              'Compact cinema camera and warm key light set up for Instagram reels strategy 2027 video shoot',
            caption: 'Search-led Reels production built for watch time, saves, and DM shares.',
            aspect: '16/9',
            isIllustrative: false,
          }),
        ]
      : []),
    pNode([
      textNode('A smart '),
      textNode('Instagram reels strategy 2027', 1),
      textNode(
        ' is not about dancing to trending audio. For a service business, views from teenagers in another country do not pay your rent. You want high retention and meaningful actions from local buyers.',
      ),
    ]),
    pNode([textNode('Instagram weighs three signals above passive likes:')]),
    listNode('bullet', [
      [
        textNode('Watch Time & Rewatches:', 1),
        textNode(
          ' Keep business Reels tight—typically 20 to 45 seconds. Hook the viewer in the first 2 seconds with on-screen text that mirrors a search query (e.g., "3 things to check before joining a gym in Hyderabad").',
        ),
      ],
      [
        textNode('Saves:', 1),
        textNode(
          ' Educational breakdowns, pricing transparency, menu highlights, and before-and-after process clips get saved by people planning to buy later this week.',
        ),
      ],
      [
        textNode('Shares (DM sends):', 1),
        textNode(
          ' Relatable local insights, couple/friend recommendations ("Best Sunday brunch under ₹1,200 in Bandra"), and myth-busting clips get forwarded directly in DMs—Instagram’s strongest distribution signal.',
        ),
      ],
    ]),
    headingNode('h3', 'Practical Reel formats for Indian small businesses'),
    listNode('bullet', [
      [textNode('Myth vs. Fact:', 1), textNode(' A dentist answering "Does teeth scaling weaken enamel?"')],
      [
        textNode('Transparent Breakdown:', 1),
        textNode(' A gym coach showing "What ₹1,800/month actually includes at our studio."'),
      ],
      [
        textNode('Process Walkthrough:', 1),
        textNode(' A café showing how cold brew or sourdough is prepared fresh each morning.'),
      ],
      [
        textNode('Client FAQ:', 1),
        textNode(' Answering the #1 question customers ask on the phone before visiting.'),
      ],
    ]),
    pNode([
      textNode('At '),
      textNode('G8G Media', 1),
      textNode(
        ', we build monthly Reel calendars around real customer objections rather than random trends—combining crisp production with search-led scripting so every video works like a 24/7 salesperson.',
      ),
    ]),

    headingNode('h2', 'Step 4: Convert profile visits into WhatsApp enquiries'),
    ...(whatsappMediaId
      ? [
          blockNode('editorialImage', {
            image: whatsappMediaId,
            altOverride:
              'Business owner checking WhatsApp automation for business enquiries on smartphone at café counter',
            caption: 'Turning Instagram profile visits into fast WhatsApp enquiries.',
            aspect: '16/9',
            isIllustrative: false,
          }),
        ]
      : []),
    pNode([
      textNode(
        'Getting found is only half the job. Many Indian businesses lose leads because they make customers work too hard to book. When a local buyer lands on your profile, they rarely want to fill out a 10-field web form—they want fast answers on WhatsApp.',
      ),
    ]),
    pNode([
      textNode('Combining '),
      textNode('Instagram search optimization', 1),
      textNode(' with simple '),
      textNode('WhatsApp automation for business', 1),
      textNode(' closes that gap:'),
    ]),
    listNode('bullet', [
      [
        textNode('Put a direct WhatsApp link in your bio:', 1),
        textNode(
          ' Pre-fill a short message ("Hi, I found you on Instagram and want details about [Service].") so customers do not type from scratch.',
        ),
      ],
      [
        textNode('Use keyword DM triggers responsibly:', 1),
        textNode(
          ' Ask Reel viewers to comment a keyword (MENU, PRICE, or TRIAL) to trigger an automated DM with your brochure and WhatsApp link.',
        ),
      ],
      [
        textNode('Set up WhatsApp Business quick replies:', 1),
        textNode(
          ' Prepare instant replies for pricing, Google Maps location, and time slots so leads hear back in under 2 minutes.',
        ),
      ],
    ]),
    pNode([
      textNode(
        'Even a small improvement in response speed can turn existing profile traffic into booked appointments without spending an extra rupee on ads. See how our ',
      ),
      linkNode('social media management and WhatsApp enquiry workflow', '/services/social-media-management'),
      textNode(' connects content directly to lead capture.'),
    ]),

    headingNode('h2', 'Common mistakes Indian businesses make'),
    pNode([
      textNode(
        'If your page has stalled despite regular posting, check whether you are making one of these five common mistakes:',
      ),
    ]),
    listNode('number', [
      [
        textNode('Using a generic brand-only Name field:', 1),
        textNode(' Writing only "Rohan’s Kitchen" gives search engines zero clue about your cuisine or city.'),
      ],
      [
        textNode('Relying on "Link in bio" without context:', 1),
        textNode(' Tell visitors what they get (for example, "Download menu" or "Book ₹499 consultation").'),
      ],
      [
        textNode('Posting stock Canva quotes:', 1),
        textNode(' Generic quotes attract zero local buyers and hurt watch time and saves.'),
      ],
      [
        textNode('Copying 25–30 unrelated hashtags:', 1),
        textNode(' Broad tags dilute your account’s topic clarity.'),
      ],
      [
        textNode('Ignoring DMs and comments for hours:', 1),
        textNode(' A prospect messaging at 7 PM will message a competitor by 7:15 PM if nobody replies.'),
      ],
    ]),
    pNode([
      textNode('Working with a dedicated '),
      textNode('social media marketing agency India', 1),
      textNode(
        ' businesses trust—like G8G Media—helps you fix these structural leaks before scaling content volume or paid spend.',
      ),
    ]),

    headingNode('h2', '30-day Instagram SEO checklist'),
    pNode([
      textNode('Follow this four-week plan to rebuild your profile and content around '),
      textNode('Instagram SEO 2027', 1),
      textNode(':'),
    ]),
    blockNode('comparisonTable', {
      title: '30-Day Instagram SEO Checklist for Indian Businesses',
      subtitle: 'Week-by-week action plan from profile foundation to WhatsApp lead conversion.',
      isIllustrative: false,
      columns: [
        { header: 'Week' },
        { header: 'Focus Area' },
        { header: 'Exact Action Items' },
        { header: 'Goal' },
      ],
      rows: [
        {
          cells: [
            { value: 'Week 1' },
            { value: 'Profile Foundation' },
            { value: 'Update Name field (Service + City), rewrite 4-line bio, add WhatsApp link, and pin 3 core posts.' },
            { value: 'Make your profile readable to Instagram & Google.' },
          ],
        },
        {
          cells: [
            { value: 'Week 2' },
            { value: 'Keyword Mapping' },
            { value: 'List 15 real customer questions, map to Reels/carousels, write search hooks, cap at 3–5 hashtags.' },
            { value: 'Align content with buyer search intent.' },
          ],
        },
        {
          cells: [
            { value: 'Week 3' },
            { value: 'Reels & Carousels' },
            { value: 'Publish 3 search-led Reels (20–45s) + 2 saveable carousels with descriptive Alt Text.' },
            { value: 'Increase watch time, saves, and DM shares.' },
          ],
        },
        {
          cells: [
            { value: 'Week 4' },
            { value: 'WhatsApp & Audit' },
            { value: 'Enable WhatsApp quick replies & DM triggers; review Insights and double down on top topics.' },
            { value: 'Convert visits into WhatsApp enquiries.' },
          ],
        },
      ],
      caption: 'Four-week implementation roadmap for local Indian brands.',
    }),

    headingNode('h2', 'Frequently Asked Questions'),
    headingNode('h3', '1. Does Instagram SEO work for small local businesses in India with under 1,000 followers?'),
    pNode([
      textNode(
        'Yes. Instagram Search and Google rank relevance, location keywords, and engagement quality—not just follower count. A local salon, clinic, or café with an optimised Name field, bio, and search-led captions can rank with just a few hundred followers.',
      ),
    ]),
    headingNode('h3', '2. How many hashtags should I use on Instagram in 2027?'),
    pNode([
      textNode(
        'Stick to 3 to 5 specific hashtags combining your service and city (like #DentalClinicJaipur). Using 25–30 generic hashtags no longer helps reach.',
      ),
    ]),
    headingNode('h3', '3. How do Instagram posts show up on Google Search?'),
    pNode([
      textNode(
        'Google indexes public professional accounts. When your bio, captions, spoken Reel audio, and alt text clearly state your service and city, Google can surface your profile or posts for local queries.',
      ),
    ]),
    headingNode('h3', '4. Should Indian businesses use Hinglish or English for Instagram SEO?'),
    pNode([
      textNode(
        'Use natural English for your Name field, bio, and primary keywords (matching how people type local searches), and speak naturally in English or Hinglish on camera.',
      ),
    ]),
    headingNode('h3', '5. How long does it take to see enquiries from Instagram SEO?'),
    pNode([
      textNode(
        'Profile and WhatsApp link fixes can lift conversions within days, while ranking consistently for local Reel and Google searches usually builds over 4 to 8 weeks.',
      ),
    ]),

    headingNode('h2', 'Ready to Turn Search Views Into Real Enquiries?'),
    pNode([
      textNode(
        'You do not need to dance on camera or post three times a day to get customers from Instagram. You need a clear search foundation, Reels built around real buyer questions, and a frictionless path from profile visit to WhatsApp enquiry.',
      ),
    ]),
    blockNode('callout', {
      variant: 'takeaway',
      title: 'Want Us to Build This for Your Brand?',
      body: 'DM GROW on Instagram @g8gmedia or reach out through our enquiry form to set up a search-first Instagram and Reels system tailored to your business.',
    }),
    pNode([
      textNode('Want us to do this for your brand? DM ', 1),
      textNode('GROW', 1),
      textNode(' on Instagram @g8gmedia or '),
      linkNode('contact G8G Media', '/contact?service=social-management'),
      textNode('.'),
    ]),
  ]

  const lexicalContent = {
    root: {
      type: 'root',
      version: 1,
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      children,
    },
  }

  const postPayload = {
    title: 'Instagram SEO 2027: How Indian Small Businesses Get Found on Instagram Search and Google',
    slug,
    excerpt:
      'Master Instagram SEO 2027 for Indian small businesses. Rank in Instagram search & Google and turn profile visits into real WhatsApp enquiries.',
    content: lexicalContent,
    category: socialMediaId,
    tags: [
      { tag: 'Instagram SEO 2027' },
      { tag: 'Instagram Marketing India' },
      { tag: 'Small Business Growth' },
      { tag: 'Reels Strategy' },
      { tag: 'WhatsApp Enquiries' },
    ],
    authorName: 'Harsh Raj',
    authorRole: 'G8G Media Editorial Team',
    showTableOfContents: true,
    featuredImagePath: '/images/blog/instagram-seo-2027-indian-small-business-hero.webp',
    featuredImageAlt:
      'Indian small business owner filming a Reel for Instagram SEO 2027 in a warm orange and cream creative studio',
    featuredImageWidth: 1200,
    featuredImageHeight: 675,
    seo: {
      title: 'Instagram SEO 2027: Get Found on Search & Google',
      description:
        'Master Instagram SEO 2027 for Indian small businesses. Rank in Instagram search & Google and turn profile visits into real WhatsApp enquiries.',
      noIndex: false,
    },
    status: 'draft' as const,
  }

  let postId: number | string
  if (existingPost.docs[0]) {
    const updated = await payload.update({
      collection: 'posts',
      id: existingPost.docs[0].id,
      data: postPayload,
    })
    postId = updated.id
    console.log(`Updated draft article (id: ${postId}, slug: ${slug}, status: ${updated.status})`)
  } else {
    const created = await payload.create({
      collection: 'posts',
      data: postPayload,
    })
    postId = created.id
    console.log(`Created draft article (id: ${postId}, slug: ${slug}, status: ${created.status})`)
  }

  process.exit(0)
}

seed().catch((error) => {
  console.error('Seed failed:', error)
  process.exit(1)
})
