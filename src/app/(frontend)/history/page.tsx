import type { Metadata } from 'next'
import { StoryPage } from '@/components/sections/StoryPage'
import { getSystemPage } from '@/lib/payload'
import { systemPageMetadata } from '@/lib/metadata'

// Wording: Content → Pages → "History of Simon's Town" (slug: history)

export function generateMetadata(): Promise<Metadata> {
  return systemPageMetadata('history')
}

export default async function HistoryPage() {
  return <StoryPage page={await getSystemPage('history')} theme="navy" />
}
