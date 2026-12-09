/**
 * Phase 2 Automated Mux Video Management Test Suite
 * Uses mocked Mux and Payload adapters — requires zero live Mux or DB credentials.
 */
import { createMuxUploadSession } from '../src/lib/mux/uploadService.ts'
import { processMuxWebhook } from '../src/lib/mux/webhookService.ts'
import { MuxConfigError } from '../src/lib/mux/client.ts'
import { Videos } from '../src/collections/Videos.ts'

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

function createMockPayload(initialDocs = []) {
  const store = new Map(initialDocs.map((d) => [String(d.id), { ...d }]))
  let nextId = initialDocs.length + 1
  let updateCallCount = 0

  return {
    get updateCalls() {
      return updateCallCount
    },
    getStore() {
      return store
    },
    async find({ where }) {
      const docs = Array.from(store.values()).filter((doc) => {
        if (where?.muxAssetId?.equals) return doc.muxAssetId === where.muxAssetId.equals
        if (where?.muxUploadId?.equals) return doc.muxUploadId === where.muxUploadId.equals
        return false
      })
      return { docs }
    },
    async findByID({ id }) {
      return store.get(String(id)) || null
    },
    async create({ data }) {
      const id = String(nextId++)
      const doc = { id, ...data }
      store.set(id, doc)
      return doc
    },
    async update({ id, data }) {
      updateCallCount++
      const existing = store.get(String(id))
      if (!existing) throw new Error('Not found')
      const updated = { ...existing, ...data }
      store.set(String(id), updated)
      return updated
    },
    async delete({ id }) {
      store.delete(String(id))
      return true
    },
  }
}

async function runTests() {
  console.log('\n======================================================')
  console.log('   G8G MEDIA PHASE 2 — MUX VIDEO TEST SUITE')
  console.log('======================================================\n')

  // --- 1. Upload URL Creation & Validation ---
  console.log('--- 1. Upload URL Creation, Auth & Error Handling ---')

  const payload1 = createMockPayload()
  const mockMuxOk = () => ({
    video: {
      uploads: {
        create: async () => ({
          id: 'upl_test_123',
          url: 'https://storage.googleapis.com/mux-direct-upload-mock',
        }),
      },
    },
  })

  // 1.1 Unauthenticated rejection
  const unauthRes = await createMuxUploadSession({
    user: null,
    rawInput: { title: 'Test Film', mimeType: 'video/mp4', fileSize: 1024 },
    corsOrigin: 'https://www.g8g.agency',
    payload: payload1,
    getMux: mockMuxOk,
  })
  assert(unauthRes.status === 401, 'Unauthenticated upload creation is rejected with HTTP 401')

  // 1.2 Non-admin/non-editor role rejection
  const viewerRes = await createMuxUploadSession({
    user: { id: 99, role: 'viewer' },
    rawInput: { title: 'Test Film', mimeType: 'video/mp4', fileSize: 1024 },
    corsOrigin: 'https://www.g8g.agency',
    payload: payload1,
    getMux: mockMuxOk,
  })
  assert(viewerRes.status === 403, 'Unauthorized role is rejected with HTTP 403')

  // 1.3 Invalid metadata rejection (missing title, bad mimeType)
  const invalidMetaRes = await createMuxUploadSession({
    user: { id: 1, role: 'admin' },
    rawInput: { title: '', mimeType: 'application/pdf', fileSize: 1024 },
    corsOrigin: 'https://www.g8g.agency',
    payload: payload1,
    getMux: mockMuxOk,
  })
  assert(invalidMetaRes.status === 422, 'Invalid metadata is rejected with HTTP 422')
  assert(
    Boolean(invalidMetaRes.body.fieldErrors?.title && invalidMetaRes.body.fieldErrors?.mimeType),
    'Returns fieldErrors for invalid title and mimeType',
  )

  // 1.4 Authenticated upload creation (editor & admin)
  const authRes = await createMuxUploadSession({
    user: { id: 2, role: 'editor' },
    rawInput: {
      title: 'Lumina Product Film',
      description: '4K launch film',
      alt: 'Lumina product showcase',
      mimeType: 'video/mp4',
      fileSize: 50 * 1024 * 1024,
    },
    corsOrigin: 'https://www.g8g.agency',
    payload: payload1,
    getMux: mockMuxOk,
  })
  assert(authRes.status === 201, 'Authenticated editor upload creation returns HTTP 201')
  assert(authRes.body.uploadId === 'upl_test_123', 'Returns Mux uploadId')
  assert(
    authRes.body.uploadUrl === 'https://storage.googleapis.com/mux-direct-upload-mock',
    'Returns temporary Mux uploadUrl',
  )
  assert(!('tokenSecret' in authRes.body), 'Does not expose Mux API credentials')
  assert(
    payload1.getStore().get(String(authRes.body.videoId))?.status === 'uploading',
    'Payload video record is updated to uploading status',
  )

  // 1.5 Missing Mux credentials
  const missingCredsRes = await createMuxUploadSession({
    user: { id: 1, role: 'admin' },
    rawInput: { title: 'Creds Check', mimeType: 'video/mp4', fileSize: 1024 },
    corsOrigin: 'https://www.g8g.agency',
    payload: payload1,
    getMux: () => {
      throw new MuxConfigError('Missing credentials')
    },
  })
  assert(missingCredsRes.status === 503, 'Missing Mux credentials returns HTTP 503')

  // 1.6 Mux upload creation failure cleans up orphan Payload record
  const payloadCleanup = createMockPayload()
  const muxFailRes = await createMuxUploadSession({
    user: { id: 1, role: 'admin' },
    rawInput: { title: 'Failing Upload', mimeType: 'video/mp4', fileSize: 1024 },
    corsOrigin: 'https://www.g8g.agency',
    payload: payloadCleanup,
    getMux: () => ({
      video: {
        uploads: {
          create: async () => {
            throw new Error('Mux API 500')
          },
        },
      },
    }),
  })
  assert(muxFailRes.status === 502, 'Mux upload creation failure returns HTTP 502')
  assert(payloadCleanup.getStore().size === 0, 'Orphan Payload record is cleaned up on Mux failure')

  // --- 2. Mux Webhook Signature, Events & Idempotency ---
  console.log('\n--- 2. Mux Webhook Verification, Events & Idempotency ---')

  const webhookPayload = createMockPayload([
    {
      id: '10',
      title: 'Webhook Test Video',
      status: 'processing',
      muxUploadId: 'upl_wh_1',
    },
  ])

  let revalidatedCount = 0

  // 2.1 Invalid webhook signature
  const invalidSigRes = await processMuxWebhook({
    rawBody: '{}',
    headers: { 'mux-signature': 't=123,v1=invalid' },
    payload: webhookPayload,
    getWebhookSecret: () => 'whsec_test',
    getMux: () => ({
      webhooks: {
        unwrap: async () => {
          throw new Error('Invalid signature')
        },
      },
    }),
  })
  assert(invalidSigRes.status === 401, 'Invalid webhook signature is rejected with HTTP 401')

  // 2.2 Valid asset.ready webhook
  const readyEvent = {
    id: 'evt_ready_001',
    type: 'video.asset.ready',
    data: {
      id: 'asset_abc',
      upload_id: 'upl_wh_1',
      duration: 42.5,
      aspect_ratio: '16:9',
      playback_ids: [{ id: 'pb_xyz_123', policy: 'public' }],
    },
  }

  const readyRes = await processMuxWebhook({
    rawBody: JSON.stringify(readyEvent),
    headers: { 'mux-signature': 't=123,v1=valid' },
    payload: webhookPayload,
    getWebhookSecret: () => 'whsec_test',
    getMux: () => ({
      webhooks: { unwrap: async () => readyEvent },
    }),
    onRevalidate: () => {
      revalidatedCount++
    },
  })
  assert(readyRes.status === 200, 'Valid video.asset.ready webhook returns HTTP 200')
  const updatedDoc = webhookPayload.getStore().get('10')
  assert(updatedDoc.status === 'ready', 'Updates video status to ready')
  assert(updatedDoc.muxAssetId === 'asset_abc', 'Saves Mux asset ID')
  assert(updatedDoc.muxPlaybackId === 'pb_xyz_123', 'Saves Mux playback ID')
  assert(updatedDoc.duration === 42.5, 'Saves video duration')
  assert(updatedDoc.aspectRatio === '16:9', 'Saves aspect ratio')
  assert(
    updatedDoc.thumbnailUrl?.includes('https://image.mux.com/pb_xyz_123/thumbnail.webp'),
    'Saves Mux thumbnail URL',
  )
  assert(revalidatedCount === 1, 'Triggers cache revalidation on ready event')

  // 2.3 Duplicate webhook delivery (idempotency)
  const updatesBeforeDup = webhookPayload.updateCalls
  const dupRes = await processMuxWebhook({
    rawBody: JSON.stringify(readyEvent),
    headers: { 'mux-signature': 't=123,v1=valid' },
    payload: webhookPayload,
    getWebhookSecret: () => 'whsec_test',
    getMux: () => ({
      webhooks: { unwrap: async () => readyEvent },
    }),
  })
  assert(dupRes.status === 200 && dupRes.body.deduplicated === true, 'Duplicate webhook is deduplicated')
  assert(
    webhookPayload.updateCalls === updatesBeforeDup,
    'Duplicate webhook performs no redundant DB update',
  )

  // 2.4 Asset-errored webhook
  const erroredPayload = createMockPayload([
    { id: '11', title: 'Corrupt Video', status: 'processing', muxUploadId: 'upl_err_1' },
  ])
  const erroredEvent = {
    id: 'evt_err_001',
    type: 'video.asset.errored',
    data: {
      id: 'asset_err',
      upload_id: 'upl_err_1',
      errors: { messages: ['Invalid input codec'] },
    },
  }
  const errRes = await processMuxWebhook({
    rawBody: JSON.stringify(erroredEvent),
    headers: { 'mux-signature': 't=123,v1=valid' },
    payload: erroredPayload,
    getWebhookSecret: () => 'whsec_test',
    getMux: () => ({
      webhooks: { unwrap: async () => erroredEvent },
    }),
  })
  assert(errRes.status === 200, 'Asset-errored webhook returns HTTP 200')
  const errDoc = erroredPayload.getStore().get('11')
  assert(errDoc.status === 'errored', 'Marks video status as errored')
  assert(errDoc.errorMessage === 'Invalid input codec', 'Stores Mux error message')

  // --- 3. Collection Access Control & Permissions ---
  console.log('\n--- 3. Videos Collection Access & Role Permissions ---')

  const publicRead = Videos.access.read({ req: { user: null } })
  assert(
    JSON.stringify(publicRead) === JSON.stringify({ status: { equals: 'ready' } }),
    'Public read access filters strictly to ready videos',
  )
  assert(
    Videos.access.read({ req: { user: { id: 1, role: 'editor' } } }) === true,
    'Authenticated users can read all video statuses',
  )
  assert(
    Videos.access.create({ req: { user: null } }) === false,
    'Public users cannot create video records',
  )
  assert(
    Videos.access.update({ req: { user: null } }) === false,
    'Public users cannot update video records',
  )
  assert(
    Videos.access.delete({ req: { user: null } }) === false,
    'Public users cannot delete video records',
  )
  assert(
    Videos.access.create({ req: { user: { id: 2, role: 'editor' } } }) === true,
    'Editors can create video records',
  )
  assert(
    Videos.access.delete({ req: { user: { id: 2, role: 'editor' } } }) === false,
    'Editors cannot delete video records',
  )
  assert(
    Videos.access.delete({ req: { user: { id: 1, role: 'admin' } } }) === true,
    'Admins can delete video records',
  )

  const sensitiveFieldNames = ['muxUploadId', 'muxAssetId', 'errorMessage', 'lastWebhookEventId']
  for (const fieldName of sensitiveFieldNames) {
    const field = Videos.fields.find((f) => 'name' in f && f.name === fieldName)
    assert(
      field?.access?.read({ req: { user: null } }) === false,
      `Sensitive field "${fieldName}" is hidden from public reads`,
    )
  }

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
