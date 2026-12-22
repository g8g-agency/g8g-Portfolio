import type { Metadata } from 'next'
import { buildDedicatedServiceMetadata, renderDedicatedServicePage } from '@/lib/servicePageHelper'

export const metadata: Metadata = buildDedicatedServiceMetadata('ai-video-production')

export default function AiVideoProductionPage() {
  return renderDedicatedServicePage('ai-video-production')
}
