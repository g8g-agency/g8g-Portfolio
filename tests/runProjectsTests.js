/**
 * Phase 3A Automated Projects & Portfolio CMS Test Suite
 */
import {
  Projects,
  normalizeSlug,
  validatePublishedProjectVideos,
} from '../src/collections/Projects.ts'
import { runProjectsImport } from '../src/lib/cms/importProjects.ts'
import { mapPayloadProjectToFrontend } from '../src/lib/cms/projects.ts'
import { getCaseStudySchema, getVideoObjectSchema } from '../src/lib/structuredData.ts'
import { SITE_URL } from '../src/lib/siteConfig.ts'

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

async function runTests() {
  console.log('\n======================================================')
  console.log('   G8G MEDIA PHASE 3A — PROJECTS CMS TEST SUITE')
  console.log('======================================================\n')

  // --- 1. Access Control & Permissions ---
  console.log('--- 1. Public Read Access, Draft Exclusion & Write Permissions ---')
  const publicRead = Projects.access.read({ req: { user: null } })
  assert(
    JSON.stringify(publicRead) === JSON.stringify({ status: { equals: 'published' } }),
    'Public read access filters strictly to published projects (excludes drafts)',
  )
  assert(
    Projects.access.read({ req: { user: { id: 1, role: 'editor' } } }) === true,
    'Authenticated CMS users can read draft and published projects',
  )
  assert(
    Projects.access.create({ req: { user: null } }) === false &&
      Projects.access.update({ req: { user: null } }) === false &&
      Projects.access.delete({ req: { user: null } }) === false,
    'Public users cannot create, update, or delete projects',
  )
  assert(
    Projects.access.create({ req: { user: { id: 2, role: 'editor' } } }) === true &&
      Projects.access.update({ req: { user: { id: 2, role: 'editor' } } }) === true,
    'Editors can create and update projects',
  )
  assert(
    Projects.access.delete({ req: { user: { id: 2, role: 'editor' } } }) === false &&
      Projects.access.delete({ req: { user: { id: 1, role: 'admin' } } }) === true,
    'Only admins can delete projects',
  )

  // --- 2. Unique Slug & Video Relationship Validation ---
  console.log('\n--- 2. Slug Normalization & Video Relationship Validation ---')
  assert(
    normalizeSlug('Welcome Hotel by ITC') === 'welcome-hotel-by-itc',
    'normalizeSlug formats titles into clean URL slugs',
  )

  const tabsField = Projects.fields.find((f) => f.type === 'tabs')
  const infoTab = tabsField?.tabs?.find((t) => t.label === 'Project Information')
  const slugField = infoTab?.fields?.find((f) => 'name' in f && f.name === 'slug')
  assert(
    Boolean(slugField && 'unique' in slugField && slugField.unique === true),
    'Projects slug field enforces uniqueness',
  )

  let rejectedNonReady = false
  try {
    await validatePublishedProjectVideos({
      status: 'published',
      featuredVideo: 1,
      findVideoById: async () => ({ id: 1, status: 'processing' }),
    })
  } catch {
    rejectedNonReady = true
  }
  assert(rejectedNonReady, 'Rejects publishing a project with a non-ready Mux video')

  let allowedReady = true
  try {
    await validatePublishedProjectVideos({
      status: 'published',
      featuredVideo: 1,
      findVideoById: async () => ({ id: 1, status: 'ready' }),
    })
  } catch {
    allowedReady = false
  }
  assert(allowedReady, 'Allows publishing a project with a ready Mux video')

  // --- 3. Missing Media Handling & Safe Public Mapping ---
  console.log('\n--- 3. Missing Media Handling & Public Field Safety ---')
  const mappedMissing = mapPayloadProjectToFrontend({
    id: 42,
    title: 'Minimal Project',
    slug: 'minimal-project',
    category: 'brand-film',
    status: 'published',
    featuredVideo: {
      id: 9,
      status: 'processing',
      muxPlaybackId: 'should_not_use',
      muxUploadId: 'secret_upload_id',
      muxAssetId: 'secret_asset_id',
    },
  })
  assert(mappedMissing.playbackId === undefined, 'Ignores featuredVideo when status is not ready')
  assert(mappedMissing.thumbnail === undefined, 'Handles missing thumbnail/poster gracefully')
  assert(
    !('muxUploadId' in mappedMissing) && !('muxAssetId' in mappedMissing),
    'Never exposes internal Mux upload/asset IDs in mapped project',
  )

  const mappedReady = mapPayloadProjectToFrontend({
    id: 43,
    title: 'Ready Mux Project',
    slug: 'ready-mux-project',
    shortDescription: 'A ready Mux film',
    category: 'advertising',
    status: 'published',
    duration: '0:45',
    featuredVideo: {
      id: 1,
      status: 'ready',
      muxPlaybackId: 'pb_ready_999',
      thumbnailUrl: 'https://image.mux.com/pb_ready_999/thumbnail.webp',
    },
    seo: {
      title: 'Custom SEO Title | G8G Media',
      description: 'Custom SEO description',
      canonicalUrl: `${SITE_URL}/work/ready-mux-project`,
    },
  })
  assert(mappedReady.playbackId === 'pb_ready_999', 'Uses ready Mux video playbackId')
  assert(
    mappedReady.videoUrl === 'https://stream.mux.com/pb_ready_999.m3u8',
    'Builds HLS stream URL from ready Mux video',
  )

  // --- 4. SEO & Structured Data ---
  console.log('\n--- 4. Project SEO Metadata & Structured Data ---')
  assert(
    mappedReady.seoTitle === 'Custom SEO Title | G8G Media' &&
      mappedReady.seoDescription === 'Custom SEO description' &&
      mappedReady.canonicalUrl === 'https://www.g8g.agency/work/ready-mux-project',
    'Preserves project SEO title, description, and canonical URL',
  )
  const csSchema = getCaseStudySchema(mappedReady, SITE_URL)
  const vidSchema = getVideoObjectSchema(mappedReady, SITE_URL)
  assert(
    csSchema['@type'] === 'CreativeWork' &&
      vidSchema['@type'] === 'VideoObject' &&
      vidSchema.contentUrl === 'https://stream.mux.com/pb_ready_999.m3u8',
    'Generates valid CreativeWork and VideoObject JSON-LD for CMS projects',
  )

  // --- 5. Idempotent Migration / Import ---
  console.log('\n--- 5. Existing Project Import & Idempotency ---')
  const dbMap = new Map()
  let nextId = 1
  const adapter = {
    async findBySlug(slug) {
      return dbMap.get(slug) || null
    },
    async createProject(data) {
      const record = { id: nextId++, slug: String(data.slug), ...data }
      dbMap.set(record.slug, record)
      return record
    },
  }

  const firstRun = await runProjectsImport(adapter)
  assert(firstRun.created.length === 6, 'Imports all 6 existing verified projects')
  assert(firstRun.draftsCreated.length === 8, 'Creates 8 draft records for supplied project names')
  assert(firstRun.errors.length === 0, 'Zero errors on initial import')
  assert(
    dbMap.get('welcome-hotel-by-itc')?.status === 'draft' &&
      dbMap.get('welcome-hotel-by-itc')?.featured === false,
    'Supplied incomplete projects remain drafts and unfeatured',
  )

  const secondRun = await runProjectsImport(adapter)
  assert(
    secondRun.created.length === 0 &&
      secondRun.draftsCreated.length === 0 &&
      secondRun.skipped.length === 14,
    'Second migration run is idempotent (skips all 14 existing records)',
  )

  console.log('\n------------------------------------------------------')
  console.log(`Results: ${passedCount} passed, ${failedCount} failed`)
  console.log('======================================================\n')

  if (failedCount > 0) {
    process.exit(1)
  }
}

runTests().catch((err) => {
  console.error(err)
  process.exit(1)
})
