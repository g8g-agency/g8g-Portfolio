import type { Metadata } from 'next'
import { buildDedicatedServiceMetadata, renderDedicatedServicePage } from '@/lib/servicePageHelper'

export const metadata: Metadata = buildDedicatedServiceMetadata('instagram-management')

export default function InstagramManagementPage() {
  return renderDedicatedServicePage('instagram-management')
}
