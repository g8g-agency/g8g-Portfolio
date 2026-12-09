/**
 * Automated Test Suite for G8G Media Three-Step Enquiry System
 * Validates:
 * 1. Valid multi-service submission (INR & USD, optional projectOverview).
 * 2. Email-only submission (no phone).
 * 3. Phone-only submission (no email).
 * 4. Optional budget ('not-decided', 'open-to-recommendations').
 * 5. Missing required name & missing both email and phone -> 422.
 * 6. Invalid email & invalid phone format -> 422.
 * 7. Invalid service selection -> 422.
 * 8. Oversized request body (>50 KB) -> 413.
 * 9. Honeypot spam trap rejection -> 400.
 * 10. Rate limiting enforcement -> 429.
 * 11. Contact context query parameter mapping.
 */

import { EventEmitter } from 'events'
import fs from 'fs'
import os from 'os'
import path from 'path'
import {
  handleContactRequest,
  resetRateLimitStore,
} from '../server/contactHandler.ts'
import { mapQueryToService } from '../src/schemas/contact.ts'

const originalExcelPath = process.env.EXCEL_INQUIRIES_PATH
const tempTestDir = fs.mkdtempSync(path.join(os.tmpdir(), 'g8g-contact-test-'))
process.env.EXCEL_INQUIRIES_PATH = path.join(tempTestDir, 'inquiries.xlsx')

function createMockRequest({
  method = 'POST',
  url = '/api/contact',
  body = {},
  rawBody = null,
  ip = '127.0.0.1',
  headers = {},
}) {
  const req = new EventEmitter()
  req.method = method
  req.url = url
  req.socket = { remoteAddress: ip }
  req.headers = {
    'content-type': 'application/json',
    ...headers,
  }

  process.nextTick(() => {
    const payload = rawBody !== null ? rawBody : JSON.stringify(body)
    req.emit('data', Buffer.from(payload))
    req.emit('end')
  })

  return req
}

function createMockResponse() {
  const res = {
    statusCode: 200,
    headers: {},
    body: '',
    setHeader(key, val) {
      this.headers[key.toLowerCase()] = val
    },
    writeHead(status, headers = {}) {
      this.statusCode = status
      Object.entries(headers).forEach(([k, v]) => this.setHeader(k, v))
    },
    end(chunk = '') {
      this.body = chunk.toString()
      this.emit?.('finish')
    },
    getJson() {
      try {
        return JSON.parse(this.body)
      } catch {
        return null
      }
    },
  }
  return res
}

async function runTests() {
  console.log('\n======================================================')
  console.log('   G8G MEDIA — 3-STEP ENQUIRY TEST SUITE')
  console.log('======================================================\n')

  let passed = 0
  let failed = 0

  function assert(condition, testName) {
    if (condition) {
      console.log(`  [PASS] ${testName}`)
      passed++
    } else {
      console.error(`  [FAIL] ${testName}`)
      failed++
    }
  }

  resetRateLimitStore()

  // 1. Valid Multi-Service Submission (with optional projectOverview omitted)
  {
    const req = createMockRequest({
      ip: '10.0.0.1',
      body: {
        services: ['social-media-management', 'instagram-growth', 'video-production'],
        projectOverview: '',
        currency: 'INR',
        budget: 'inr-1-5l-3l',
        fullName: 'Aarav Mehta',
        email: 'aarav@brandstudio.in',
        phone: '+91 98765 43210',
      },
    })
    const res = createMockResponse()
    await handleContactRequest(req, res)
    const data = res.getJson()

    assert(res.statusCode === 200, 'Test 1.1: Valid multi-service submission returns HTTP 200')
    assert(data?.success === true, 'Test 1.2: Valid submission returns success=true')
    assert(data?.referenceId?.startsWith('G8G-INQ-'), 'Test 1.3: Safe reference ID generated')
    assert(data?.status === 'accepted' || data?.status === 'delivered', 'Test 1.4: Legitimate status returned')
  }

  // 2. Email-Only Submission (no phone, open-to-recommendations USD budget)
  {
    const req = createMockRequest({
      ip: '10.0.0.2',
      body: {
        services: ['brand-strategy', 'linkedin-management'],
        projectOverview: 'Looking to grow executive presence and B2B inbound on LinkedIn.',
        currency: 'USD',
        budget: 'open-to-recommendations',
        fullName: 'Claire Bennett',
        email: 'claire@northstar.co',
        phone: '',
      },
    })
    const res = createMockResponse()
    await handleContactRequest(req, res)
    const data = res.getJson()

    assert(res.statusCode === 200, 'Test 2.1: Email-only submission returns HTTP 200')
    assert(data?.success === true, 'Test 2.2: Email-only submission succeeds')
  }

  // 3. Phone-Only Submission (no email, optional budget omitted -> defaults to not-decided)
  {
    const req = createMockRequest({
      ip: '10.0.0.3',
      body: {
        services: ['cgi-3d-animation', 'ai-video-creation'],
        fullName: 'Rohan Kapoor',
        email: '',
        phone: '+91 99887 76655',
      },
    })
    const res = createMockResponse()
    await handleContactRequest(req, res)
    const data = res.getJson()

    assert(res.statusCode === 200, 'Test 3.1: Phone-only submission returns HTTP 200')
    assert(data?.success === true, 'Test 3.2: Phone-only submission succeeds without email or budget')
  }

  // 4. Empty Required Name & Missing Both Email and Phone -> HTTP 422
  {
    const req = createMockRequest({
      ip: '10.0.0.4',
      body: {
        services: ['content-creation'],
        fullName: '',
        email: '',
        phone: '',
      },
    })
    const res = createMockResponse()
    await handleContactRequest(req, res)
    const data = res.getJson()

    assert(res.statusCode === 422, 'Test 4.1: Empty name & missing contact method returns HTTP 422')
    assert(data?.success === false, 'Test 4.2: Returns success=false')
    assert(!!data?.fieldErrors?.fullName, 'Test 4.3: Flags missing fullName error')
    assert(!!data?.fieldErrors?.email, 'Test 4.4: Flags missing contact method error')
  }

  // 5. Invalid Email & Invalid Phone Format -> HTTP 422
  {
    const req = createMockRequest({
      ip: '10.0.0.5',
      body: {
        services: ['digital-campaigns'],
        fullName: 'Jordan Bell',
        email: 'not-an-email-address',
        phone: '123',
      },
    })
    const res = createMockResponse()
    await handleContactRequest(req, res)
    const data = res.getJson()

    assert(res.statusCode === 422, 'Test 5.1: Invalid email and phone return HTTP 422')
    assert(!!data?.fieldErrors?.email, 'Test 5.2: Rejects malformed email string')
    assert(!!data?.fieldErrors?.phone, 'Test 5.3: Rejects invalid phone number')
  }

  // 6. Empty or Invalid Service Selection -> HTTP 422
  {
    const req = createMockRequest({
      ip: '10.0.0.6',
      body: {
        services: ['unsupported-service-category'],
        fullName: 'Elena Rostova',
        email: 'elena@brand.com',
      },
    })
    const res = createMockResponse()
    await handleContactRequest(req, res)
    const data = res.getJson()

    assert(res.statusCode === 422, 'Test 6.1: Unknown service option returns HTTP 422')
    assert(
      Object.keys(data?.fieldErrors || {}).some((k) => k.startsWith('services')),
      'Test 6.2: Flags invalid services field error',
    )
  }

  // 7. Oversized Request Body (>50 KB)
  {
    const giantString = 'A'.repeat(60 * 1024)
    const req = createMockRequest({
      ip: '10.0.0.7',
      rawBody: JSON.stringify({
        services: ['video-production'],
        fullName: 'Bot User',
        email: 'bot@spam.com',
        projectOverview: giantString,
      }),
    })
    const res = createMockResponse()
    await handleContactRequest(req, res)
    const data = res.getJson()

    assert(res.statusCode === 413, 'Test 7.1: Request exceeding 50 KB returns HTTP 413 Payload Too Large')
    assert(data?.error?.includes('too large'), 'Test 7.2: Returns explicit size rejection error')
  }

  // 8. Honeypot Spam Trap
  {
    const req = createMockRequest({
      ip: '10.0.0.8',
      body: {
        services: ['other-services'],
        fullName: 'Spam Bot 3000',
        email: 'spammer@botnet.xyz',
        honeypot: 'Automated spam payload filling hidden field',
      },
    })
    const res = createMockResponse()
    await handleContactRequest(req, res)
    const data = res.getJson()

    assert(res.statusCode === 400, 'Test 8.1: Honeypot trap triggers HTTP 400 rejection')
    assert(data?.error?.includes('spam'), 'Test 8.2: Rejection message cites spam filter')
  }

  // 9. Rate Limiting Enforcement (Max 5 requests per 15 mins)
  {
    const testIp = '192.168.100.99'
    let rateLimited = false

    for (let i = 0; i < 6; i++) {
      const req = createMockRequest({
        ip: testIp,
        body: {
          services: ['social-media-management'],
          fullName: `Requester ${i}`,
          email: `requester${i}@example.com`,
        },
      })
      const res = createMockResponse()
      await handleContactRequest(req, res)

      if (res.statusCode === 429) {
        rateLimited = true
      }
    }

    assert(rateLimited, 'Test 9.1: Rate limiting triggers HTTP 429 after 5 requests from same IP')
  }

  // 10. Contact Context Query Parameter Mapping
  {
    assert(mapQueryToService('social-management') === 'social-media-management', 'Test 10.1: Maps social-management')
    assert(mapQueryToService('instagram-growth') === 'instagram-growth', 'Test 10.2: Maps instagram-growth')
    assert(mapQueryToService('linkedin-management') === 'linkedin-management', 'Test 10.3: Maps linkedin-management')
    assert(mapQueryToService('content-creation') === 'content-creation', 'Test 10.4: Maps content-creation')
    assert(mapQueryToService('video-production') === 'video-production', 'Test 10.5: Maps video-production')
    assert(mapQueryToService('cgi') === 'cgi-3d-animation', 'Test 10.6: Maps cgi alias')
    assert(mapQueryToService('ai-video') === 'ai-video-creation', 'Test 10.7: Maps ai-video alias')
    assert(mapQueryToService('brand-strategy') === 'brand-strategy', 'Test 10.8: Maps brand-strategy')
    assert(mapQueryToService('digital-campaigns') === 'digital-campaigns', 'Test 10.9: Maps digital-campaigns')
    assert(mapQueryToService('unknown-random-query') === undefined, 'Test 10.10: Rejects unknown query string')
  }

  console.log('\n------------------------------------------------------')
  console.log(`Results: ${passed} passed, ${failed} failed`)
  console.log('======================================================\n')

  if (originalExcelPath === undefined) delete process.env.EXCEL_INQUIRIES_PATH
  else process.env.EXCEL_INQUIRIES_PATH = originalExcelPath
  fs.rmSync(tempTestDir, { recursive: true, force: true })

  if (failed > 0) {
    process.exit(1)
  }
}

runTests().catch((err) => {
  console.error('Test execution failed with error:', err)
  process.exit(1)
})
