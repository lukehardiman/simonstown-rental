import type { Metadata } from 'next'
import { StoryPage } from '@/components/sections/StoryPage'
import { getSystemPage } from '@/lib/payload'
import { systemPageMetadata } from '@/lib/metadata'

// Wording: Content → Pages → "The Hardiman Family" (slug: family)

export function generateMetadata(): Promise<Metadata> {
  return systemPageMetadata('family')
}

export default async function FamilyPage() {
  return <StoryPage page={await getSystemPage('family')} theme="fynbos" enquiryButton />
}
