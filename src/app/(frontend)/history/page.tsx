import type { Metadata } from 'next'
import { StoryPage } from '@/components/sections/StoryPage'
import { systemPageMetadata } from '@/lib/metadata'

// Wording: Content → Pages → "History of Simon's Town" (slug: history)

export function generateMetadata(): Promise<Metadata> {
  return systemPageMetadata('history')
}

export default function HistoryPage() {
  return <StoryPage slug="history" theme="navy" />
}
