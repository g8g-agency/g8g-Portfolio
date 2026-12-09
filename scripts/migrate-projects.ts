import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import { runProjectsImport } from '../src/lib/cms/importProjects'

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/)
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)$/)
    if (!match) continue
    const key = match[1]
    const value = match[2].trim().replace(/^["']|["']$/g, '')
    if (!process.env[key]) {
      process.env[key] = value
    }
  }
}

async function main() {
  loadEnvLocal()
  const { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })

  const report = await runProjectsImport({
    findBySlug: async (slug) => {
      const res = await payload.find({
        collection: 'projects',
        where: { slug: { equals: slug } },
        limit: 1,
        overrideAccess: true,
      })
      const doc = res.docs[0]
      return doc ? { id: doc.id, slug: doc.slug } : null
    },
    createProject: async (data) => {
      const created = await payload.create({
        collection: 'projects',
        data: data as never,
        overrideAccess: true,
      })
      return { id: created.id, slug: created.slug }
    },
  })

  console.log('\n=== G8G Media Projects Migration Report ===')
  console.log(`Published projects created (${report.created.length}):`, report.created)
  console.log(`Draft projects created (${report.draftsCreated.length}):`, report.draftsCreated)
  console.log(`Existing records skipped (${report.skipped.length}):`, report.skipped)
  if (report.errors.length > 0) {
    console.error(`Errors (${report.errors.length}):`, report.errors)
    process.exit(1)
  }
  console.log('Migration complete.\n')
  process.exit(0)
}

main().catch((err) => {
  console.error('Migration failed:', err)
  process.exit(1)
})
