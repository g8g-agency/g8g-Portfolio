/**
 * Automated Technical SEO, AEO, and GEO Test Suite for G8G Media
 * Verifies sitemap.xml, robots.txt, AI crawlers, llms.txt, canonical definitions,
 * JSON-LD structured data (Organization, FAQPage, VideoObject, HowTo, ItemList, ContactPage).
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  getOrganizationSchema,
  getWebsiteSchema,
  getVideoProductionServiceSchema,
  getBreadcrumbSchema,
  getCaseStudySchema,
  getFaqSchema,
  getVideoObjectSchema,
  getProductionProcessSchema,
  getPortfolioCollectionSchema,
  getContactPageSchema,
} from '../src/lib/structuredData.ts'
import { projects } from '../src/data/projects.ts'
import robots from '../src/app/robots.ts'
import sitemap from '../src/app/sitemap.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')

let passedCount = 0
let failedCount = 0

function assert(condition, message) {
  if (condition) {
    console.log(`  [PASS] ${message}`)
    passedCount++
  } else {
    console.error(`  [FAIL] ${message}`)
    failedCount++
  }
}

console.log('\n======================================================')
console.log('   G8G MEDIA — SEO, AEO & GEO VALIDATION SUITE')
console.log('======================================================\n')

// 1. Robots.txt & AI Crawler Verification (SEO + AEO + GEO)
console.log('--- 1. Robots.txt Directives & AI Crawlers ---')
const staticRobotsPath = path.join(ROOT_DIR, 'public', 'robots.txt')
assert(!fs.existsSync(staticRobotsPath), 'public/robots.txt is removed so src/app/robots.ts is not overridden')
const robotsConfig = robots()
const rulesList = Array.isArray(robotsConfig.rules) ? robotsConfig.rules : [robotsConfig.rules]
const wildcardRule = rulesList.find((r) => r.userAgent === '*')
assert(Boolean(wildcardRule), 'Specifies User-agent: *')
assert(wildcardRule?.allow === '/', 'Allows root path indexing')
assert(
  Array.isArray(wildcardRule?.disallow) &&
    wildcardRule.disallow.includes('/admin') &&
    wildcardRule.disallow.includes('/api/'),
  'Disallows indexing of /admin and /api/ endpoints',
)
assert(
  robotsConfig.sitemap === 'https://www.g8g.agency/sitemap.xml',
  'Declares canonical sitemap location (https://www.g8g.agency/sitemap.xml)',
)
assert(
  robotsConfig.host === 'https://www.g8g.agency',
  'Declares canonical host (https://www.g8g.agency)',
)
const aiRule = rulesList.find((r) => Array.isArray(r.userAgent))
const aiAgents = Array.isArray(aiRule?.userAgent) ? aiRule.userAgent : []
assert(aiAgents.includes('GPTBot'), 'Explicitly allows OpenAI GPTBot for ChatGPT search')
assert(aiAgents.includes('PerplexityBot'), 'Explicitly allows PerplexityBot for Perplexity AI')
assert(aiAgents.includes('ClaudeBot'), 'Explicitly allows Anthropic ClaudeBot')
assert(aiAgents.includes('Google-Extended'), 'Explicitly allows Google-Extended for Gemini / SGE')
assert(
  Array.isArray(aiRule?.disallow) && aiRule.disallow.includes('/admin'),
  'Disallows /admin for AI crawlers as well',
)

// 2. Dynamic Sitemap.xml Verification
console.log('\n--- 2. XML Sitemap Verification ---')
const staticSitemapPath = path.join(ROOT_DIR, 'public', 'sitemap.xml')
assert(!fs.existsSync(staticSitemapPath), 'public/sitemap.xml is removed so src/app/sitemap.ts is not overridden')
const sitemapEntries = await sitemap()
const sitemapUrls = sitemapEntries.map((e) => e.url)
assert(Array.isArray(sitemapEntries) && sitemapEntries.length >= 10, `Dynamic sitemap returns ${sitemapEntries.length} URLs`)

// Check essential static routes including Services Hub and dedicated service pages
const essentialRoutes = [
  'https://www.g8g.agency/',
  'https://www.g8g.agency/services',
  'https://www.g8g.agency/services/video-production',
  'https://www.g8g.agency/services/social-media-management',
  'https://www.g8g.agency/services/instagram-management',
  'https://www.g8g.agency/services/linkedin-management',
  'https://www.g8g.agency/services/ai-video-production',
  'https://www.g8g.agency/work',
  'https://www.g8g.agency/about',
  'https://www.g8g.agency/contact',
]
essentialRoutes.forEach((route) => {
  assert(sitemapUrls.includes(route), `Includes canonical route: ${route}`)
})
assert(!sitemapUrls.some((u) => u.includes('g8g.media')), 'Excludes outdated g8g.media domain from sitemap')

// Check published project slugs exist in sitemap
assert(projects.length === 6, `Verified registry contains exactly 6 projects (found ${projects.length})`)
projects.forEach((p) => {
  const projectUrl = `https://www.g8g.agency/work/${p.slug}`
  assert(sitemapUrls.includes(projectUrl), `Includes published case study slug: ${p.slug}`)
})

// Verify draft projects and private/test routes are excluded
const draftSlugs = [
  'real-estate',
  'portfolio',
  'nishkar',
  'project-set',
]
draftSlugs.forEach((slug) => {
  assert(!sitemapUrls.includes(`https://www.g8g.agency/work/${slug}`), `Excludes draft project slug: ${slug}`)
})
assert(!sitemapUrls.some((u) => u.includes('/test')), 'Excludes testing routes')
assert(!sitemapUrls.some((u) => u.includes('/api')), 'Excludes API endpoints')
assert(!sitemapUrls.some((u) => u.includes('/admin')), 'Excludes /admin route')

// 3. Hosting & SPA Fallbacks
console.log('\n--- 3. Hosting & SPA Direct Routing Fallbacks ---')
const redirectsPath = path.join(ROOT_DIR, 'public', '_redirects')
assert(fs.existsSync(redirectsPath), 'public/_redirects exists for Netlify/Cloudflare')
if (fs.existsSync(redirectsPath)) {
  const redirectsContent = fs.readFileSync(redirectsPath, 'utf-8')
  assert(redirectsContent.includes('/*      /index.html   200'), 'Configures wildcard 200 rewrite for client-side routing')
}

const vercelPath = path.join(ROOT_DIR, 'vercel.json')
assert(fs.existsSync(vercelPath), 'vercel.json exists')
if (fs.existsSync(vercelPath)) {
  const vercelJson = JSON.parse(fs.readFileSync(vercelPath, 'utf-8'))
  assert(Array.isArray(vercelJson.rewrites), 'Contains rewrites rule array')
  assert(Array.isArray(vercelJson.headers), 'Configures custom security headers')
}

// 4. Structured Data (JSON-LD) Validation (SEO + AEO + GEO)
console.log('\n--- 4. Structured Data (JSON-LD) Schemas ---')
const org = getOrganizationSchema('https://www.g8g.agency')
assert(org['@context'] === 'https://schema.org', 'Organization context is schema.org')
assert(org['@type'] === 'Organization', 'Organization @type is Organization')
assert(org.name === 'G8G Media', 'Primary brand name is accurately G8G Media')
assert(org.alternateName.includes('G8G Agency'), 'Alternate name includes G8G Agency')
assert(org.slogan === 'We Make Brands Impossible to Ignore.', 'Organization slogan matches approved positioning')
assert(!('priceRange' in org) && !('currenciesAccepted' in org) && !('paymentAccepted' in org), 'Organization excludes LocalBusiness-only pricing/payment fields')
assert(!('address' in org), 'Organization excludes invalid Worldwide address')
assert(!('founder' in org) && !('foundingDate' in org), 'Organization excludes unverified founder/foundingDate')
assert(
  Array.isArray(org.sameAs) &&
    org.sameAs.includes('https://www.instagram.com/g8gmedia/') &&
    !org.sameAs.some((u) => u.includes('shandilyaAdarsh') || u.includes('linkedin.com') || u.includes('youtube.com')),
  'Organization sameAs includes verified Instagram and excludes unverified profiles',
)
assert(Array.isArray(org.knowsAbout) && org.knowsAbout.includes('AI-Assisted Video Creation') && org.knowsAbout.includes('Instagram & LinkedIn Social Media Management'), 'Organization knowsAbout includes AI video and Instagram/LinkedIn management')
assert(Array.isArray(org.areaServed) && org.areaServed.length >= 3, 'Organization specifies international geographic reach (GEO)')
assert(org.hasOfferCatalog && org.hasOfferCatalog['@type'] === 'OfferCatalog', 'Organization declares rich OfferCatalog')
assert(!('aggregateRating' in org), 'Zero fake aggregate ratings in Organization schema')
assert(!('review' in org), 'Zero fake reviews in Organization schema')

const serviceSchema = getVideoProductionServiceSchema('https://www.g8g.agency')
assert(serviceSchema['@type'] === 'Service', 'Service schema @type is Service')
assert(serviceSchema.serviceType === 'Video Production & Digital Brand Growth', 'Service type covers Video Production & Digital Brand Growth')

const breadcrumbs = getBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Work', path: '/work' },
], 'https://www.g8g.agency')
assert(breadcrumbs['@type'] === 'BreadcrumbList', 'Breadcrumbs @type is BreadcrumbList')
assert(breadcrumbs.itemListElement.length === 2, 'Breadcrumbs has 2 hierarchy items')

const sampleProject = projects[0]
const caseStudySchema = getCaseStudySchema(sampleProject, 'https://www.g8g.agency')
assert(caseStudySchema['@type'] === 'CreativeWork', 'Case study @type is CreativeWork')
assert(caseStudySchema.headline === sampleProject.title, 'Case study headline matches project title')
assert(caseStudySchema.video && caseStudySchema.video['@type'] === 'VideoObject', 'Case study links to VideoObject schema')

// 5. AEO (Answer Engine Optimization) Schemas
console.log('\n--- 5. AEO (Answer Engine Optimization) Schemas ---')
const sampleFaqs = [
  { question: 'What is the turnaround time?', answer: '3 to 5 weeks standard.' },
  { question: 'Do you offer 3D CGI?', answer: 'Yes, Unreal Engine 5.4 photorealistic CGI.' },
]
const faqSchema = getFaqSchema(sampleFaqs, 'https://www.g8g.agency')
assert(faqSchema['@type'] === 'FAQPage', 'FAQ schema @type is FAQPage')
assert(Array.isArray(faqSchema.mainEntity) && faqSchema.mainEntity.length === 2, 'FAQ schema formats question-answer entity pairs')
assert(faqSchema.mainEntity[0]['@type'] === 'Question', 'First item is a Schema Question')
assert(faqSchema.mainEntity[0].acceptedAnswer['@type'] === 'Answer', 'First item has acceptedAnswer Answer')

const videoObject = getVideoObjectSchema(sampleProject, 'https://www.g8g.agency')
assert(videoObject['@type'] === 'VideoObject', 'VideoObject schema @type is VideoObject')
assert(videoObject.name === sampleProject.title, 'VideoObject name matches project title')
assert(Array.isArray(videoObject.thumbnailUrl), 'VideoObject contains valid thumbnailUrl array')
assert(typeof videoObject.duration === 'string' && videoObject.duration.startsWith('PT'), 'VideoObject duration is formatted in ISO 8601 (PT)')

const videoObjectWithTimestamp = getVideoObjectSchema(
  { ...sampleProject, createdAt: '2026-12-05T01:00:00.000Z' },
  'https://www.g8g.agency',
)
assert(videoObjectWithTimestamp.uploadDate === '2026-12-05T01:00:00.000Z', 'VideoObject uses actual CMS createdAt/updatedAt when available')

const processSchema = getProductionProcessSchema('https://www.g8g.agency')
assert(processSchema['@type'] === 'HowTo', 'Process schema @type is HowTo')
assert(Array.isArray(processSchema.step) && processSchema.step.length === 4, 'Process contains 4 production steps')

const collectionSchema = getPortfolioCollectionSchema(projects, 'https://www.g8g.agency')
assert(collectionSchema['@type'] === 'ItemList', 'Portfolio collection @type is ItemList')
assert(collectionSchema.itemListElement.length === 6, 'Portfolio ItemList contains all 6 projects')

const contactSchema = getContactPageSchema('https://www.g8g.agency')
assert(contactSchema['@type'] === 'ContactPage', 'ContactPage schema @type is ContactPage')
assert(contactSchema.mainEntity['@type'] === 'ContactPoint', 'ContactPage includes ContactPoint entity')

// 6. GEO (Generative Engine Optimization) Artifacts
console.log('\n--- 6. Generative Engine Optimization (llms.txt standard) ---')
const llmsPath = path.join(ROOT_DIR, 'public', 'llms.txt')
assert(fs.existsSync(llmsPath), 'public/llms.txt exists for LLM agents (llmstxt.org)')
if (fs.existsSync(llmsPath)) {
  const llmsContent = fs.readFileSync(llmsPath, 'utf-8')
  assert(llmsContent.includes('# G8G Media'), 'llms.txt declares primary header # G8G Media')
  assert(llmsContent.includes('120M+'), 'llms.txt provides verifiable 120M+ proof points')
  assert(llmsContent.includes('harsh.raj@g8g.agency'), 'llms.txt provides direct inquiry channel')
  assert(llmsContent.includes('https://www.g8g.agency/work'), 'llms.txt includes canonical project links')
}

const llmsFullPath = path.join(ROOT_DIR, 'public', 'llms-full.txt')
assert(fs.existsSync(llmsFullPath), 'public/llms-full.txt exists for deep RAG ingestion')
if (fs.existsSync(llmsFullPath)) {
  const fullContent = fs.readFileSync(llmsFullPath, 'utf-8')
  assert(fullContent.includes('Executive Summary'), 'llms-full.txt provides full Executive Summary')
  assert(fullContent.includes('Production Workflow'), 'llms-full.txt details 4-phase production pipeline')
}

// 7. Page Metadata, Canonical Isolation & Heading Hierarchy
console.log('\n--- 7. Page Metadata, Canonical Isolation & Heading Hierarchy ---')
const layoutSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app', '(frontend)', 'layout.tsx'), 'utf-8')
assert(!layoutSrc.includes('25.2048') && !layoutSrc.includes('55.2708'), 'layout.tsx removes unverified Dubai geo coordinates')
assert(!layoutSrc.includes('alternates:'), 'layout.tsx does not leak homepage canonical to 404 pages')

const notFoundSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app', '(frontend)', 'not-found.tsx'), 'utf-8')
assert(notFoundSrc.includes('absolute:') && notFoundSrc.includes('index: false'), 'not-found.tsx uses absolute title and noindex')

for (const pageRel of [
  'about/page.tsx',
  'contact/page.tsx',
  'services/page.tsx',
  'services/video-production/page.tsx',
  'work/page.tsx',
]) {
  const src = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app', '(frontend)', pageRel), 'utf-8')
  assert(src.includes('images:') && src.includes('twitter:'), `${pageRel} defines explicit Open Graph images and Twitter metadata`)
}

const nextConfigSrc = fs.readFileSync(path.join(ROOT_DIR, 'next.config.js'), 'utf-8')
assert(
  nextConfigSrc.includes("value: 'g8g.agency'") && nextConfigSrc.includes('https://www.g8g.agency/:path*'),
  'next.config.js configures permanent apex-to-www redirect preserving paths',
)
assert(!nextConfigSrc.includes("source: '/services'"), 'next.config.js no longer redirects /services away from Services Hub')

const explorerSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'components', 'portfolio', 'PortfolioExplorer.tsx'), 'utf-8')
assert(explorerSrc.includes('<h2'), 'PortfolioExplorer provides h2 before h3 project cards')

const caseStudySrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'app', '(frontend)', 'work', '[slug]', 'page.tsx'), 'utf-8')
assert(!caseStudySrc.includes('<h4'), 'Case study template avoids h2 -> h4 heading skip')

console.log('\n------------------------------------------------------')
console.log(`Results: ${passedCount} passed, ${failedCount} failed`)
console.log('======================================================\n')

if (failedCount > 0) {
  process.exit(1)
}
