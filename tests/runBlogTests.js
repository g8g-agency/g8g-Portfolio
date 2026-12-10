/**
 * Automated Blog CMS, Validation, SEO & Access Control Test Suite (Phase 6.3)
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  isValidBlogImagePath,
  calculateReadingTimeFromLexical,
  normalizeBlogSlug,
} from '../src/lib/cms/blogValidation.ts'
import { mapPayloadPostToFrontend } from '../src/lib/cms/blog.ts'
import { extractTocFromLexical, slugifyHeading } from '../src/lib/cms/blogToc.ts'
import { Posts } from '../src/collections/Posts.ts'
import { BlogCategories } from '../src/collections/BlogCategories.ts'
import { getBlogPostingSchema, getBlogCollectionSchema } from '../src/lib/structuredData.ts'
import sitemap from '../src/app/sitemap.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')

let passed = 0
let failed = 0

function assert(cond, msg) {
  if (cond) {
    console.log(`  [PASS] ${msg}`)
    passed++
  } else {
    console.error(`  [FAIL] ${msg}`)
    failed++
  }
}

console.log('\n======================================================')
console.log('   G8G MEDIA PHASE 6.3 — BLOG CMS & SEO TEST SUITE')
console.log('======================================================\n')

// 1. Strict Image Path Validation (Option A + Mux)
console.log('--- 1. Image Path Validation ---')
assert(isValidBlogImagePath('/images/blog/covers/ai-video.webp'), 'Accepts local /images/blog/ .webp path')
assert(isValidBlogImagePath('/images/blog/authors/harsh.jpg'), 'Accepts local /images/blog/ .jpg path')
assert(
  isValidBlogImagePath('https://image.mux.com/xrGxtM42QXSKc2dsptj00KxWxth2E9z02u0159yloSnlU8/thumbnail.webp?time=19.7'),
  'Accepts valid Mux thumbnail URL',
)
assert(!isValidBlogImagePath('https://evil.com/hack.png'), 'Rejects arbitrary external URL')
assert(!isValidBlogImagePath('http://image.mux.com/abc/thumbnail.webp'), 'Rejects non-HTTPS Mux URL')
assert(!isValidBlogImagePath('//evil.com/hack.png'), 'Rejects protocol-relative URL')
assert(!isValidBlogImagePath('/images/blog/../secret.png'), 'Rejects path traversal')
assert(!isValidBlogImagePath('/images/showcase/logo.png'), 'Rejects non-blog local path')
assert(!isValidBlogImagePath('data:image/png;base64,AAA'), 'Rejects data URI')

// 2. Reading Time Calculation
console.log('\n--- 2. Lexical Reading Time Calculation ---')
const sampleLexical = {
  root: {
    children: [
      {
        type: 'paragraph',
        children: [{ type: 'text', text: Array(450).fill('word').join(' ') }],
      },
    ],
  },
}
assert(calculateReadingTimeFromLexical(sampleLexical) === 3, 'Calculates 3 min read for 450 words (~200 wpm)')
assert(calculateReadingTimeFromLexical(sampleLexical, 7) === 7, 'Respects manual readingTimeMinutes override')
assert(calculateReadingTimeFromLexical(null) === 1, 'Handles empty/null Lexical content safely (1 min)')
assert(normalizeBlogSlug('  AI Video & CGI: Guide 2026! ') === 'ai-video-cgi-guide-2026', 'Normalizes blog slugs')

// 3. Access Control & Draft Exclusion
console.log('\n--- 3. Access Control & Draft Exclusion ---')
const publicRead = Posts.access.read({ req: { user: null } })
assert(
  typeof publicRead === 'object' && publicRead.status?.equals === 'published',
  'Public read access filters Posts strictly to published',
)
assert(Posts.access.read({ req: { user: { id: 1, role: 'editor' } } }) === true, 'Authenticated users can read drafts')
assert(!Posts.access.create({ req: { user: null } }), 'Public users cannot create Posts')
assert(!Posts.access.delete({ req: { user: { id: 1, role: 'editor' } } }), 'Editors cannot delete Posts')
assert(Posts.access.delete({ req: { user: { id: 1, role: 'admin' } } }), 'Admins can delete Posts')
assert(BlogCategories.access.read({ req: { user: null } }) === true, 'BlogCategories are publicly readable')

// 4. Publishing Validation Hook
console.log('\n--- 4. Publishing & Validation Hooks ---')
const beforeValidate = Posts.hooks.beforeValidate[0]
let missingImgRejected = false
try {
  beforeValidate({ data: { title: 'Test Post', status: 'published' }, originalDoc: {} })
} catch {
  missingImgRejected = true
}
assert(missingImgRejected, 'Rejects publishing a post without featuredImagePath')

let badUrlRejected = false
try {
  beforeValidate({
    data: {
      title: 'Test Post',
      status: 'draft',
      featuredImagePath: 'https://unsplash.com/photo.jpg',
    },
    originalDoc: {},
  })
} catch {
  badUrlRejected = true
}
assert(badUrlRejected, 'Rejects arbitrary external featuredImagePath')

// 5. Mapper & Author Attribution (No Company Logo Avatar)
console.log('\n--- 5. Mapper & Author Attribution ---')
const mapped = mapPayloadPostToFrontend({
  id: 10,
  title: 'Editorial Test',
  slug: 'editorial-test',
  excerpt: 'Summary',
  featuredImagePath: '/images/blog/covers/test.webp',
  featuredImageAlt: 'Cover alt',
  status: 'published',
  relatedPosts: [
    { id: 11, slug: 'draft-rel', title: 'Draft Rel', status: 'draft' },
    { id: 12, slug: 'pub-rel', title: 'Pub Rel', status: 'published' },
  ],
})
assert(mapped.authorName === 'Harsh Raj', 'Defaults authorName to Harsh Raj')
assert(mapped.authorRole === 'G8G Media Editorial Team', 'Defaults authorRole to G8G Media Editorial Team')
assert(mapped.authorAvatarPath === undefined, 'Omits authorAvatarPath when none is supplied (never uses logo)')
assert(mapped.relatedPosts.length === 1 && mapped.relatedPosts[0].slug === 'pub-rel', 'Filters out draft relatedPosts')

const headerSrc = fs.readFileSync(
  path.join(ROOT_DIR, 'src', 'components', 'blog', 'BlogArticleHeader.tsx'),
  'utf-8',
)
assert(!headerSrc.includes('logo.png'), 'BlogArticleHeader never uses company logo as author avatar')

// 6. Structured Data & Sitemap
console.log('\n--- 6. BlogPosting Schema & Sitemap ---')
const postSchema = getBlogPostingSchema(mapped, 'https://www.g8g.agency')
assert(postSchema['@type'] === 'BlogPosting', 'Generates BlogPosting schema')
assert(postSchema.author['@type'] === 'Person' && postSchema.author.name === 'Harsh Raj', 'BlogPosting author is Person Harsh Raj')
assert(postSchema.publisher['@id'] === 'https://www.g8g.agency/#organization', 'BlogPosting publisher links to #organization')

const colSchema = getBlogCollectionSchema([mapped], 'https://www.g8g.agency')
assert(colSchema['@type'] === 'CollectionPage', 'Generates CollectionPage schema for /blog')

const sitemapEntries = await sitemap()
assert(sitemapEntries.some((e) => e.url === 'https://www.g8g.agency/blog'), 'Sitemap includes /blog')

// 7. Automatic Table of Contents & Lexical ImportMap
console.log('\n--- 7. Automatic Table of Contents & Lexical ImportMap ---')
assert(slugifyHeading('1. AI & CGI: Guide (2027)!') === '1-ai-cgi-guide-2027', 'Generates URL-safe heading anchors')

const tocLexical = {
  root: {
    children: [
      { type: 'paragraph', children: [{ type: 'text', text: 'Intro text' }] },
      { type: 'heading', tag: 'h2', children: [{ type: 'text', text: 'Overview' }] },
      { type: 'heading', tag: 'h3', children: [{ type: 'text', text: 'Core Setup' }] },
      { type: 'heading', tag: 'h2', children: [{ type: 'text', text: 'Overview' }] },
      { type: 'heading', tag: 'h4', children: [{ type: 'text', text: 'Ignored H4' }] },
    ],
  },
}
const tocResult = extractTocFromLexical(tocLexical)
assert(tocResult.headings.length === 3, 'Extracts only H2 and H3 headings (3 total)')
assert(
  tocResult.sections.length === 2 &&
    tocResult.sections[0].children.length === 1 &&
    tocResult.sections[0].children[0].id === 'core-setup',
  'Nests H3 headings under preceding H2',
)
assert(
  tocResult.headings[0].id === 'overview' && tocResult.headings[2].id === 'overview-2',
  'Deduplicates identical heading IDs deterministically',
)
assert(
  tocResult.headingIdByBlockIndex[1] === 'overview' &&
    tocResult.headingIdByBlockIndex[2] === 'core-setup',
  'Maps heading IDs by block index for BlogRichText',
)

const emptyToc = extractTocFromLexical({ root: { children: [{ type: 'paragraph', children: [] }] } })
assert(emptyToc.headings.length === 0 && emptyToc.sections.length === 0, 'Handles empty heading sets cleanly')

const importMapSrc = fs.readFileSync(
  path.join(ROOT_DIR, 'src', 'app', '(payload)', 'admin', 'importMap.js'),
  'utf-8',
)
assert(
  importMapSrc.includes('BlocksFeatureClient') &&
    importMapSrc.includes('TableFeatureClient') &&
    importMapSrc.includes('FixedToolbarFeatureClient'),
  'Payload importMap includes BlocksFeatureClient, TableFeatureClient, and FixedToolbarFeatureClient',
)

const tocField = Posts.fields.find((f) => 'name' in f && f.name === 'showTableOfContents')
assert(
  Boolean(tocField && tocField.type === 'checkbox' && tocField.defaultValue === false),
  'Posts defines showTableOfContents checkbox defaulting to false',
)
assert(mapped.showTableOfContents === false, 'mapPayloadPostToFrontend defaults showTableOfContents to false')
assert(
  mapPayloadPostToFrontend({
    id: 10,
    title: 'Editorial Test',
    slug: 'editorial-test',
    showTableOfContents: true,
  }).showTableOfContents === true,
  'mapPayloadPostToFrontend preserves showTableOfContents=true when enabled',
)

console.log('\n------------------------------------------------------')
console.log(`Results: ${passed} passed, ${failed} failed`)
console.log('======================================================\n')

if (failed > 0) process.exit(1)
