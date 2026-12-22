import type { Metadata } from 'next'
import { buildDedicatedServiceMetadata, renderDedicatedServicePage } from '@/lib/servicePageHelper'

export const metadata: Metadata = buildDedicatedServiceMetadata('social-media-management')

export default function SocialMediaManagementPage() {
  return renderDedicatedServicePage('social-media-management')
}
