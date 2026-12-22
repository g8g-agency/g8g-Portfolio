import type { Metadata } from 'next'
import { buildDedicatedServiceMetadata, renderDedicatedServicePage } from '@/lib/servicePageHelper'

export const metadata: Metadata = buildDedicatedServiceMetadata('linkedin-management')

export default function LinkedInManagementPage() {
  return renderDedicatedServicePage('linkedin-management')
}
