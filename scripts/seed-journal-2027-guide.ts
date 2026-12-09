import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq <= 0) continue
    const key = trimmed.slice(0, eq).trim()
    const val = trimmed.slice(eq + 1).trim().replace(/^"|"$/g, '')
    if (!process.env[key]) {
      process.env[key] = val
    }
  }
}

function pNode(children: Array<Record<string, unknown>>) {
  return {
    type: 'paragraph',
    version: 1,
    direction: 'ltr',
    format: '',
    indent: 0,
    children,
  }
}

function textNode(text: string, format = 0) {
  return {
    type: 'text',
    version: 1,
    text,
    format,
    detail: 0,
    mode: 'normal',
    style: '',
  }
}

function linkNode(label: string, url: string, newTab = false) {
  return {
    type: 'link',
    version: 3,
    direction: 'ltr',
    format: '',
    indent: 0,
    fields: {
      url,
      newTab,
      linkType: 'custom',
    },
    children: [textNode(label)],
  }
}

function headingNode(tag: 'h2' | 'h3', text: string) {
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

function listNode(listType: 'bullet' | 'number', items: Array<Array<Record<string, unknown>>>) {
  return {
    type: 'list',
    version: 1,
    listType,
    tag: listType === 'number' ? 'ol' : 'ul',
    start: 1,
    direction: 'ltr',
    format: '',
    indent: 0,
    children: items.map((children, idx) => ({
      type: 'listitem',
      version: 1,
      value: idx + 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children,
    })),
  }
}

function blockNode(blockType: string, fields: Record<string, unknown>) {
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

async function main() {
  loadEnvLocal()
  const { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })

  const categoriesToEnsure = [
    {
      name: 'Brand Strategy',
      slug: 'brand-strategy',
      description: 'Positioning, visual consistency, and long-term digital brand growth.',
    },
    {
      name: 'Video & Reels',
      slug: 'video-reels',
      description: 'Commercial films, product explainers, and short-form social video.',
    },
    {
      name: 'AI & CGI',
      slug: 'ai-cgi',
      description: '3D CGI animation, hybrid AI video workflows, and art-directed visuals.',
    },
    {
      name: 'Social Media',
      slug: 'social-media',
      description: 'Instagram and LinkedIn content systems, calendars, and channel management.',
    },
  ]

  let brandStrategyId: number | string | null = null

  for (const cat of categoriesToEnsure) {
    const existing = await payload.find({
      collection: 'blog-categories',
      where: { slug: { equals: cat.slug } },
      limit: 1,
    })
    if (existing.docs[0]) {
      if (cat.slug === 'brand-strategy') brandStrategyId = existing.docs[0].id
    } else {
      const created = await payload.create({
        collection: 'blog-categories',
        data: cat,
      })
      if (cat.slug === 'brand-strategy') brandStrategyId = created.id
    }
  }

  const slug = 'how-to-build-a-strong-online-brand-presence-in-2027'
  if (brandStrategyId === null) {
    throw new Error('Failed to resolve Brand Strategy category ID.')
  }

  const existingPost = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const lexicalContent = {
    root: {
      type: 'root',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children: [
        pNode([
          textNode(
            'Building a strong online brand presence in 2027 requires aligning clear brand positioning, consistent visual identity, structured short-form and commercial video, and steady publishing on the platforms where your buyers actually research.',
            1,
          ),
          textNode(
            ' Businesses that treat video, 3D CGI, AI-assisted production, and social channels as one connected system build compounding recognition instead of relying on disconnected one-off posts.',
          ),
        ]),
        blockNode('callout', {
          variant: 'takeaway',
          title: 'Core Principle for 2027',
          body: 'Treat your website as the conversion hub, your social channels (such as Instagram and LinkedIn) as discovery and trust engines, and your video/CGI assets as reusable proof of craft.',
        }),
        headingNode('h2', '1. Understanding Online Brand Presence'),
        pNode([
          textNode(
            'Online brand presence is the combined impression a prospect forms across search results, your website, social feeds, and video assets before ever speaking to your team. Rather than chasing every new network, high-performing companies focus on clarity, visual consistency, and helpful proof.',
          ),
        ]),
        headingNode('h2', '2. Establishing Consistent Brand Identity'),
        pNode([
          textNode(
            'Consistent typography, color contrast, framing, and tone of voice help audiences recognize your business within seconds on mobile feeds. Documenting visual rules for product shots, presenter framing, and captions prevents brand drift as content volume scales.',
          ),
        ]),
        blockNode('processDiagram', {
          title: 'Brand Presence Framework',
          subtitle: 'Four connected layers from positioning to measurable channel growth.',
          steps: [
            {
              stepNumber: '01',
              title: 'Positioning & Core Message',
              description: 'Define who you serve, what problem you solve, and the visual proof that backs it up.',
            },
            {
              stepNumber: '02',
              title: 'Visual Identity System',
              description: 'Standardize color palette, typography, aspect ratios (16:9 & 9:16), and thumbnail framing.',
            },
            {
              stepNumber: '03',
              title: 'Hero & Social Video Assets',
              description: 'Pair flagship brand/product films with modular short-form Reels and LinkedIn cutdowns.',
            },
            {
              stepNumber: '04',
              title: 'Consistent Distribution',
              description: 'Publish on a sustainable weekly cadence and refine formats from real audience signals.',
            },
          ],
          caption: 'G8G Journal editorial framework for aligning brand identity and distribution.',
        }),
        headingNode('h2', '3. Choosing Suitable Social Platforms'),
        pNode([
          textNode(
            'Selecting the right platforms depends on how your customers discover and evaluate services. B2B decision-makers often validate credibility on LinkedIn, while consumer, hospitality, and lifestyle brands rely heavily on visual discovery through Instagram Reels and YouTube Shorts.',
          ),
        ]),
        blockNode('comparisonTable', {
          title: 'Social Platform Comparison for Brand Growth',
          subtitle: 'Matching format strengths to business objectives.',
          isIllustrative: false,
          columns: [
            { header: 'Platform' },
            { header: 'Primary Audience Intent' },
            { header: 'Strongest Video Formats' },
            { header: 'Recommended Role' },
          ],
          rows: [
            {
              cells: [
                { value: 'Instagram' },
                { value: 'Visual discovery, lifestyle & consumer consideration' },
                { value: '9:16 Reels, carousels, behind-the-scenes stories' },
                { value: 'Brand personality & product showcase' },
              ],
            },
            {
              cells: [
                { value: 'LinkedIn' },
                { value: 'B2B research, vendor evaluation & leadership trust' },
                { value: 'Native video breakdowns, case study clips, document carousels' },
                { value: 'Authority building & lead generation' },
              ],
            },
            {
              cells: [
                { value: 'YouTube & Website' },
                { value: 'High-intent search & deep pre-purchase evaluation' },
                { value: '16:9 brand films, product explainers, case study reels' },
                { value: 'Conversion hub & evergreen search visibility' },
              ],
            },
          ],
          caption: 'Reference guide aligned with platform native format documentation (Instagram Creators & LinkedIn Marketing Solutions).',
        }),
        headingNode('h2', '4. Building a Practical Content Strategy'),
        pNode([
          textNode(
            'A realistic content calendar balances authority, proof, and product clarity so teams can publish consistently without burning out. Group topics into 3 to 4 recurring pillars and repurpose flagship shoots into multiple vertical and horizontal deliverables.',
          ),
        ]),
        blockNode('comparisonTable', {
          title: 'Sample Weekly Content Calendar',
          subtitle: 'Balanced 3-post weekly cadence across Instagram and LinkedIn.',
          isIllustrative: true,
          columns: [
            { header: 'Day' },
            { header: 'Channel' },
            { header: 'Format' },
            { header: 'Content Pillar' },
          ],
          rows: [
            {
              cells: [
                { value: 'Monday' },
                { value: 'LinkedIn' },
                { value: 'Case-study breakdown + 60s clip' },
                { value: 'Proof & Craft' },
              ],
            },
            {
              cells: [
                { value: 'Wednesday' },
                { value: 'Instagram' },
                { value: '9:16 Product or Brand Reel' },
                { value: 'Visual Discovery' },
              ],
            },
            {
              cells: [
                { value: 'Friday' },
                { value: 'Instagram & LinkedIn' },
                { value: 'Educational carousel / process frame' },
                { value: 'Practical Guidance' },
              ],
            },
          ],
          caption: 'Illustrative sample schedule; adjust frequency based on production capacity.',
        }),
        headingNode('h2', '5. Using Short-Form Video and Reels'),
        pNode([
          textNode(
            'Short-form vertical video (9:16) captures attention quickly when the opening 2 seconds establish a clear visual hook and readable framing. For hospitality and food brands—such as our ',
          ),
          linkNode('The Shawarma Factory promotional film', '/work/the-shawarma-factory'),
          textNode(
            '—tight pacing and authentic visual energy communicate product appeal far faster than static flyers.',
          ),
        ]),
        headingNode('h2', '6. AI-Assisted Video Creation'),
        pNode([
          textNode(
            'Modern AI-assisted video workflows help brands visualize ambitious concepts, architectural environments, or atmospheric sequences when paired with human art direction, editing, and sound design. Explore how we applied AI-assisted storytelling in ',
          ),
          linkNode('Welcome Hotel by ITC (Bodh Gaya)', '/work/welcome-hotel-by-itc'),
          textNode(' and '),
          linkNode('Billionaire Rubaab', '/work/nexa-audio-commercial'),
          textNode('.'),
        ]),
        headingNode('h2', '7. CGI, Creative Production and Brand Storytelling'),
        pNode([
          textNode(
            'When physical precision or luxury craftsmanship matters, commercial cinematography and 3D CGI animation give full control over lighting, reflections, and product detail—as seen in our ',
          ),
          linkNode('Giordano watch commercial', '/work/giordano'),
          textNode(' and '),
          linkNode('Make Your Trip campaign film', '/work/make-your-trip'),
          textNode('. Explore our full '),
          linkNode('video production, CGI, and brand growth services', '/services/video-production'),
          textNode('.'),
        ]),
        headingNode('h2', '8. Measuring Content Performance'),
        pNode([
          textNode(
            'Avoid vanity-only reporting. Track retention, meaningful saves/shares, website click-throughs, and qualified project enquiries alongside reach so creative decisions stay tied to business outcomes.',
          ),
        ]),
        blockNode('editorialChart', {
          title: 'Illustrative Content Mix Allocation Across Funnel Stages',
          chartType: 'bar',
          unit: '%',
          isIllustrative: true,
          source: 'Illustrative G8G editorial planning model (not measured survey data)',
          explanation:
            'An illustrative 100% editorial allocation showing 40% educational/problem-solving content, 30% case-study & craft proof, 20% product/service showcases, and 10% brand culture updates.',
          dataPoints: [
            { label: 'Educational Guides & Reels', value: 40, note: 'Top-of-funnel discovery & search intent' },
            { label: 'Case Studies & Craft Proof', value: 30, note: 'Mid-funnel buyer trust' },
            { label: 'Product & Service Showcases', value: 20, note: 'Direct capability clarity' },
            { label: 'Brand Culture & Behind-the-Scenes', value: 10, note: 'Human connection' },
          ],
        }),
        blockNode('infographic', {
          title: 'Performance Measurement Framework',
          subtitle: 'Four signal groups to review monthly.',
          isIllustrative: true,
          source: 'Illustrative G8G editorial framework',
          explanation:
            'Groups content metrics into Attention (3-second hold & completion), Resonance (saves & shares), Traffic (qualified landing-page visits), and Pipeline (contact enquiries).',
          items: [
            {
              label: '01 · Attention',
              highlight: 'Watch Retention',
              detail: 'Track whether viewers stay past the opening hook and finish core scenes.',
            },
            {
              label: '02 · Resonance',
              highlight: 'Saves & Shares',
              detail: 'Measure content usefulness and peer sharing across Instagram and LinkedIn.',
            },
            {
              label: '03 · Traffic',
              highlight: 'Qualified Clicks',
              detail: 'Monitor visits from social bios, posts, and search to /services and /work.',
            },
            {
              label: '04 · Pipeline',
              highlight: 'Enquiry Intent',
              detail: 'Connect content themes to project briefs submitted via the contact page.',
            },
          ],
        }),
        headingNode('h2', '9. Professional Social Media Management'),
        pNode([
          textNode(
            'Partnering with a dedicated creative and social management team ensures scripting, video production, calendar planning, and channel publishing move in lockstep rather than stalling between freelancers.',
          ),
        ]),
        headingNode('h2', '10. Practical Implementation Checklist'),
        listNode('number', [
          [textNode('Audit your website hero, service pages, and mobile speed for clear positioning.')],
          [textNode('Select 1–2 primary social channels (for example Instagram and LinkedIn) where buyers are active.')],
          [textNode('Produce 1 flagship brand or product film plus 4–6 modular short-form cutdowns.')],
          [textNode('Ensure all web images and videos carry descriptive alt text and structured metadata (see '), linkNode('Google Search Central Helpful Content guidelines', 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content', true), textNode(' and '), linkNode('W3C Web Accessibility Initiative', 'https://www.w3.org/WAI/fundamentals/accessibility-intro/', true), textNode(').')],
          [textNode('Review retention, saves, and enquiry quality monthly and iterate.')],
        ]),
        headingNode('h2', 'Ready to Build Your Brand Presence?'),
        pNode([
          textNode(
            'If you want a unified creative partner for brand films, 3D CGI, AI-assisted visuals, and Instagram & LinkedIn growth, ',
          ),
          linkNode('start a project with G8G Media', '/contact'),
          textNode('.'),
        ]),
      ],
    },
  }

  const postPayload = {
    title: 'How to Build a Strong Online Brand Presence in 2027: A Practical Guide for Businesses',
    slug,
    excerpt:
      'A practical 10-step guide to building a cohesive online brand presence in 2027 across brand identity, short-form Reels, AI-assisted video, 3D CGI, and Instagram & LinkedIn management.',
    content: lexicalContent,
    category: brandStrategyId,
    tags: [
      { tag: 'Brand Strategy' },
      { tag: 'Video Production' },
      { tag: 'AI Video' },
      { tag: '3D CGI' },
      { tag: 'Social Media Management' },
    ],
    authorName: 'Harsh Raj',
    authorRole: 'G8G Media Editorial Team',
    featuredImagePath:
      'https://image.mux.com/xrGxtM42QXSKc2dsptj00KxWxth2E9z02u0159yloSnlU8/thumbnail.webp?time=12&width=1200&height=750&fit_mode=smartcrop',
    featuredImageAlt:
      'Commercial brand film frame by G8G Media illustrating visual storytelling craft',
    featuredImageWidth: 1200,
    featuredImageHeight: 750,
    seo: {
      title: 'How to Build a Strong Online Brand Presence in 2027',
      description:
        'Practical guide for businesses on building online brand presence in 2027 with video production, 3D CGI, AI-assisted visuals, and Instagram & LinkedIn strategy.',
      noIndex: false,
    },
    status: 'draft' as const,
  }

  if (existingPost.docs[0]) {
    const updated = await payload.update({
      collection: 'posts',
      id: existingPost.docs[0].id,
      data: {
        ...postPayload,
        category: brandStrategyId,
        content: lexicalContent as never,
      },
    })
    console.log('Updated existing DRAFT cornerstone post:', updated.id, updated.slug, updated.status)
  } else {
    const created = await payload.create({
      collection: 'posts',
      data: {
        ...postPayload,
        category: brandStrategyId,
        content: lexicalContent as never,
      },
    })
    console.log('Created DRAFT cornerstone post:', created.id, created.slug, created.status)
  }

  process.exit(0)
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
