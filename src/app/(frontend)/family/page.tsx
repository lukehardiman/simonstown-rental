import type { Metadata } from 'next'
import { StoryPage } from '@/components/sections/StoryPage'
import { systemPageMetadata } from '@/lib/metadata'

// Wording: Content → Pages → "The Hardiman Family" (slug: family)

export function generateMetadata(): Promise<Metadata> {
  return systemPageMetadata('family')
}

export default function FamilyPage() {
  return <StoryPage slug="family" theme="fynbos" enquiryButton />
}
