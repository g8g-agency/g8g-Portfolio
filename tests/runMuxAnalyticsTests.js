/**
 * Phase 2.1 Automated Mux Data Analytics Test Suite
 * Tests mux-embed integration using a mocked SDK — zero live Mux credentials required.
 */
import {
  attachMuxMonitor,
  buildMuxVideoMetadata,
  destroyMuxMonitor,
  detachMuxHls,
  getMuxDataEnvKey,
} from '../src/lib/mux/analytics.ts'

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

function createMockSdk() {
  const calls = []
  return {
    calls,
    sdk: {
      monitor(el, options) {
        calls.push({ el, options })
        const events = []
        const hlsAttachments = []
        let removedHls = 0
        let destroyed = false
        el.mux = {
          get deleted() {
            return destroyed
          },
          events,
          hlsAttachments,
          get removedHlsCount() {
            return removedHls
          },
          emit(name, data) {
            events.push({ name, data })
          },
          addHLSJS(hlsOpts) {
            hlsAttachments.push(hlsOpts)
          },
          removeHLSJS() {
            removedHls++
          },
          destroy() {
            destroyed = true
          },
        }
      },
    },
  }
}

function runTests() {
  console.log('\n======================================================')
  console.log('   G8G MEDIA PHASE 2.1 — MUX DATA ANALYTICS SUITE')
  console.log('======================================================\n')

  // 1. Missing Environment Key
  console.log('--- 1. Environment Key & Non-Blocking Behavior ---')
  const origEnvKey = process.env.NEXT_PUBLIC_MUX_DATA_ENV_KEY
  delete process.env.NEXT_PUBLIC_MUX_DATA_ENV_KEY
  assert(getMuxDataEnvKey() === undefined, 'getMuxDataEnvKey returns undefined when unset')

  const mock1 = createMockSdk()
  const elMissing = {}
  const attachedWithoutKey = attachMuxMonitor({
    videoEl: elMissing,
    envKey: getMuxDataEnvKey(),
    metadata: buildMuxVideoMetadata({ title: 'Test', playerInitTime: 1000 }),
    sdk: mock1.sdk,
  })
  assert(attachedWithoutKey === false, 'Skips analytics when NEXT_PUBLIC_MUX_DATA_ENV_KEY is missing')
  assert(mock1.calls.length === 0, 'Does not call mux.monitor when env key is missing')

  // 2. Successful initialization + Privacy + Metadata + HLS.js
  console.log('\n--- 2. Initialization, Privacy & HLS.js Integration ---')
  process.env.NEXT_PUBLIC_MUX_DATA_ENV_KEY = 'env_key_test_123'
  const envKey = getMuxDataEnvKey()
  assert(envKey === 'env_key_test_123', 'Reads NEXT_PUBLIC_MUX_DATA_ENV_KEY when configured')

  const mockHlsInstance = { id: 'hls-1' }
  const MockHlsClass = function MockHls() {}
  const meta = buildMuxVideoMetadata({
    envKey,
    videoId: 'prj-nexa',
    playbackId: 'pb_123',
    title: 'Billionaire Rubaab',
    playerInitTime: 1700000000000,
  })

  const el1 = {}
  const attached = attachMuxMonitor({
    videoEl: el1,
    envKey,
    hlsInstance: mockHlsInstance,
    HlsConstructor: MockHlsClass,
    metadata: meta,
    sdk: mock1.sdk,
  })
  assert(attached === true, 'Initializes Mux Data when env key is present')
  assert(mock1.calls.length === 1, 'Calls mux.monitor once')
  const callOpts = mock1.calls[0].options
  assert(callOpts.respectDoNotTrack === true, 'Sets respectDoNotTrack: true')
  assert(callOpts.disableCookies === true, 'Sets disableCookies: true for consent-free privacy')
  assert(callOpts.hlsjs === mockHlsInstance, 'Passes active HLS.js instance')
  assert(callOpts.Hls === MockHlsClass, 'Passes HLS.js constructor')
  assert(callOpts.data.video_id === 'prj-nexa', 'Sets stable video_id')
  assert(callOpts.data.video_title === 'Billionaire Rubaab', 'Sets video_title')
  assert(callOpts.data.video_series === 'G8G Media Portfolio', 'Sets video_series')
  assert(callOpts.data.video_stream_type === 'on-demand', 'Sets video_stream_type')
  assert(callOpts.data.player_name === 'G8G Media Video Player', 'Sets player_name')
  assert(callOpts.data.player_version === '0.1.0', 'Sets player_version')
  assert(callOpts.data.player_init_time === 1700000000000, 'Sets player_init_time')
  assert(
    !('viewer_user_id' in callOpts.data) && !('email' in callOpts.data),
    'Does not include PII in metadata',
  )

  // 3. Video source change & duplicate initialization prevention
  console.log('\n--- 3. Video Source Changes & Multiple Players ---')
  const mockHlsInstance2 = { id: 'hls-2' }
  const changed = attachMuxMonitor({
    videoEl: el1,
    envKey,
    hlsInstance: mockHlsInstance2,
    HlsConstructor: MockHlsClass,
    metadata: buildMuxVideoMetadata({
      envKey,
      videoId: 'prj-terra',
      title: 'Terra Motors Brand Film',
      playerInitTime: 1700000000000,
    }),
    sdk: mock1.sdk,
  })
  assert(changed === true, 'Handles source change on already-monitored element')
  assert(mock1.calls.length === 1, 'Does not call mux.monitor twice on same video element')
  assert(
    el1.mux.events.length === 1 &&
      el1.mux.events[0].name === 'videochange' &&
      el1.mux.events[0].data.video_id === 'prj-terra',
    'Emits videochange event with updated video metadata',
  )
  assert(
    el1.mux.hlsAttachments.length === 1 && el1.mux.hlsAttachments[0].hlsjs === mockHlsInstance2,
    'Re-attaches new HLS.js instance on source change',
  )

  // 4. Multiple player instances
  const el2 = {}
  attachMuxMonitor({
    videoEl: el2,
    envKey,
    metadata: buildMuxVideoMetadata({
      envKey,
      videoId: 'prj-geico',
      title: 'GEICO Animated Partnership',
      playerInitTime: 1700000001000,
    }),
    sdk: mock1.sdk,
  })
  assert(mock1.calls.length === 2, 'Monitors multiple independent player instances separately')

  // 5. Player cleanup
  console.log('\n--- 4. Cleanup & Failure Resilience ---')
  detachMuxHls(el1)
  assert(el1.mux.removedHlsCount === 1, 'detachMuxHls calls removeHLSJS on cleanup')
  destroyMuxMonitor(el1)
  assert(el1.mux.deleted === true, 'destroyMuxMonitor calls mux.destroy on unmount')

  // 6. Playback continues if analytics fails (e.g. ad blocker)
  const failingSdk = {
    monitor() {
      throw new Error('Blocked by ad blocker')
    },
  }
  const elFail = {}
  let threw = false
  let failResult = true
  try {
    failResult = attachMuxMonitor({
      videoEl: elFail,
      envKey,
      metadata: meta,
      sdk: failingSdk,
    })
  } catch {
    threw = true
  }
  assert(threw === false && failResult === false, 'Analytics SDK errors are caught and never block playback')

  if (origEnvKey === undefined) delete process.env.NEXT_PUBLIC_MUX_DATA_ENV_KEY
  else process.env.NEXT_PUBLIC_MUX_DATA_ENV_KEY = origEnvKey

  console.log('\n------------------------------------------------------')
  console.log(`Results: ${passedCount} passed, ${failedCount} failed`)
  console.log('======================================================\n')

  if (failedCount > 0) {
    process.exit(1)
  }
}

runTests()
