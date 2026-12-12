import type { Metadata } from 'next'
import { getSiteSettings, getSystemPage } from '@/lib/payload'
import type { SystemPageSlug } from '@/lib/default-pages'

/**
 * <head> metadata for one of the fixed pages, taken from the SEO tab of its
 * Pages entry (falling back to the launch wording).
 */
export async function systemPageMetadata(slug: SystemPageSlug): Promise<Metadata> {
  const [{ meta }, settings] = await Promise.all([getSystemPage(slug), getSiteSettings()])
  const siteOgImage = settings.seo?.ogImage
  const imageUrl =
    meta.imageUrl ||
    (typeof siteOgImage === 'object' && siteOgImage !== null ? siteOgImage.url : null)

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${slug}` },
    // A page-level openGraph object replaces the layout's, so the site-wide
    // values are repeated here. Title and description are left out on purpose:
    // Next.js fills them from the page title and description above.
    openGraph: {
      type: 'website',
      locale: 'en_ZA',
      siteName: settings.siteName || undefined,
      ...(imageUrl && { images: [{ url: imageUrl }] }),
    },
  }
}
