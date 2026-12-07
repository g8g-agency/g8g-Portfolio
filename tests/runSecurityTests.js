/**
 * Security & Access Control Test Suite for Phase 1.1 Fixes:
 * 1. /api/inquiries/export fail-closed authentication (503 / 401 / 200)
 * 2. Users collection first-user admin role enforcement & subsequent user role rules
 */
import fs from 'fs'
import path from 'path'
import os from 'os'
import { NextRequest } from 'next/server'
import { GET as exportGet } from '../src/app/api/inquiries/export/route.ts'
import { resolveUserRoleOnCreate } from '../src/collections/Users.ts'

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
  console.log('   G8G MEDIA PHASE 1.1 — SECURITY TEST SUITE')
  console.log('======================================================\n')

  const originalSecret = process.env.ADMIN_SECRET_KEY
  const originalExcelPath = process.env.EXCEL_INQUIRIES_PATH

  // Setup isolated temp directory with a sample CSV for authorized export tests
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'g8g-export-test-'))
  const tempExcelPath = path.join(tempDir, 'inquiries.xlsx')
  const tempCsvPath = path.join(tempDir, 'inquiries.csv')
  fs.writeFileSync(tempCsvPath, 'Reference ID,Client Name\nG8G-TEST-1,Test Client\n', 'utf-8')
  process.env.EXCEL_INQUIRIES_PATH = tempExcelPath

  try {
    console.log('--- 1. Inquiry Export Fail-Closed Authentication ---')

    // 1.1 Missing ADMIN_SECRET_KEY -> 503
    delete process.env.ADMIN_SECRET_KEY
    const resMissingEnv = await exportGet(
      new NextRequest('http://localhost:3000/api/inquiries/export?format=csv'),
    )
    assert(resMissingEnv.status === 503, 'Missing ADMIN_SECRET_KEY returns HTTP 503')

    // 1.2 Empty ADMIN_SECRET_KEY -> 503
    process.env.ADMIN_SECRET_KEY = '   '
    const resEmptyEnv = await exportGet(
      new NextRequest('http://localhost:3000/api/inquiries/export?format=csv&secret=anything'),
    )
    assert(resEmptyEnv.status === 503, 'Whitespace-only ADMIN_SECRET_KEY returns HTTP 503')

    // 1.3 Missing request secret -> 401
    process.env.ADMIN_SECRET_KEY = 'super-secret-test-key-32-chars!!'
    const resNoSecret = await exportGet(
      new NextRequest('http://localhost:3000/api/inquiries/export?format=csv'),
    )
    assert(resNoSecret.status === 401, 'Missing request secret returns HTTP 401')

    // 1.4 Incorrect request secret -> 401
    const resWrongSecret = await exportGet(
      new NextRequest('http://localhost:3000/api/inquiries/export?format=csv&secret=wrong-key'),
    )
    assert(resWrongSecret.status === 401, 'Incorrect request secret returns HTTP 401')

    // 1.5 Valid query secret -> 200
    const resValidQuery = await exportGet(
      new NextRequest(
        'http://localhost:3000/api/inquiries/export?format=csv&secret=super-secret-test-key-32-chars!!',
      ),
    )
    assert(resValidQuery.status === 200, 'Valid query secret returns HTTP 200')
    const csvText = await resValidQuery.text()
    assert(csvText.includes('G8G-TEST-1'), 'Authorized CSV response contains inquiry data')

    // 1.6 Valid header secret -> 200
    const resValidHeader = await exportGet(
      new NextRequest('http://localhost:3000/api/inquiries/export?format=csv', {
        headers: { 'x-admin-secret': 'super-secret-test-key-32-chars!!' },
      }),
    )
    assert(resValidHeader.status === 200, 'Valid x-admin-secret header returns HTTP 200')

    console.log('\n--- 2. First-User Admin Role Enforcement ---')

    assert(
      resolveUserRoleOnCreate({ existingUserCount: 0, requestedRole: 'editor' }) === 'admin',
      'First user is forced to admin even when editor is requested',
    )
    assert(
      resolveUserRoleOnCreate({ existingUserCount: 0, requestedRole: undefined }) === 'admin',
      'First user is forced to admin when role is omitted',
    )
    assert(
      resolveUserRoleOnCreate({
        existingUserCount: 1,
        actorRole: 'editor',
        requestedRole: 'admin',
      }) === 'editor',
      'Subsequent user created by non-admin cannot escalate to admin',
    )
    assert(
      resolveUserRoleOnCreate({
        existingUserCount: 1,
        actorRole: 'admin',
        requestedRole: 'editor',
      }) === 'editor',
      'Admin can create subsequent user with editor role',
    )
    assert(
      resolveUserRoleOnCreate({
        existingUserCount: 1,
        actorRole: 'admin',
        requestedRole: 'admin',
      }) === 'admin',
      'Admin can create subsequent user with admin role',
    )
  } finally {
    if (originalSecret === undefined) delete process.env.ADMIN_SECRET_KEY
    else process.env.ADMIN_SECRET_KEY = originalSecret

    if (originalExcelPath === undefined) delete process.env.EXCEL_INQUIRIES_PATH
    else process.env.EXCEL_INQUIRIES_PATH = originalExcelPath

    fs.rmSync(tempDir, { recursive: true, force: true })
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
