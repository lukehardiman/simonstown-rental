import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { StoryPage } from '@/components/sections/StoryPage'
import { getExtraPages, getPageBySlug, getSiteSettings } from '@/lib/payload'
import { DEFAULT_PAGES } from '@/lib/default-pages'

/**
 * Extra pages — /<slug>
 *
 * Any entry under Content → Pages, other than the four fixed ones, is served
 * here: banner, rich-text body, closing strip. This is how new landing pages
 * (e.g. "Long stays in Simon's Town") are published without a code change.
 *
 * The fixed pages (history, family, area-guide, contact) and /property have
 * their own routes, which Next.js matches first.
 */

type Props = { params: Promise<{ slug: string }> }

async function getExtraPage(slug: string) {
  // Fixed pages have their own routes; never serve them a second time here.
  if (slug in DEFAULT_PAGES) return null
  return getPageBySlug(slug)
}

export async function generateStaticParams() {
  const pages = await getExtraPages()
  return pages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const [page, settings] = await Promise.all([getExtraPage(slug), getSiteSettings()])
  if (!page) return {}

  const title = page.meta?.title || page.title
  const description = page.meta?.description || page.excerpt || page.hero?.intro || undefined
  const pageImage = page.meta?.image
  const siteImage = settings.seo?.ogImage
  const imageUrl =
    (typeof pageImage === 'object' && pageImage !== null ? pageImage.url : null) ||
    (typeof siteImage === 'object' && siteImage !== null ? siteImage.url : null)

  return {
    title,
    description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      type: 'website',
      locale: 'en_ZA',
      siteName: settings.siteName || undefined,
      ...(imageUrl && { images: [{ url: imageUrl }] }),
    },
  }
}

export default async function ExtraPage({ params }: Props) {
  const { slug } = await params
  const page = await getExtraPage(slug)
  if (!page) notFound()

  return (
    <StoryPage
      page={{
        // A page with no banner heading falls back to its title, so it
        // always has a main heading.
        hero: { ...page.hero, heading: page.hero?.heading || page.title },
        content: page.content ?? null,
        callout: page.callout ?? {},
      }}
      theme="navy"
      enquiryButton
    />
  )
}
