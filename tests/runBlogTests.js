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

console.log('\n------------------------------------------------------')
console.log(`Results: ${passed} passed, ${failed} failed`)
console.log('======================================================\n')

if (failed > 0) process.exit(1)
