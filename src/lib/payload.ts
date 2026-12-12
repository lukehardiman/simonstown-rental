import { cache } from 'react'
import { getPayload } from 'payload'
import type { Where } from 'payload'
import config from '@payload-config'
import { DEFAULT_PAGES } from '@/lib/default-pages'
import type { LexicalContent, SystemPageSlug } from '@/lib/default-pages'

export async function getPayloadClient() {
  return getPayload({ config })
}

/**
 * Staging preview switch.
 *
 * With SHOW_DRAFTS=true the front end also shows content whose status is
 * still "Draft". Set it on the staging environment only: a property that is
 * being prepared (e.g. waiting for photography) can then be reviewed on
 * staging while staying invisible on production — even when both
 * environments share one database.
 */
export const showDrafts = process.env.SHOW_DRAFTS === 'true'

function statusFilter(): Where {
  return showDrafts ? {} : { status: { equals: 'published' } }
}

/**
 * Fetch a single property by slug
 */
export const getPropertyBySlug = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'properties',
    where: { slug: { equals: slug }, ...statusFilter() },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] || null
})

/**
 * Fetch all visible properties, in display order.
 * Drives the header menu, footer, home page, property list and sitemap.
 */
export const getProperties = cache(async () => {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'properties',
    where: statusFilter(),
    sort: ['sortOrder', 'title'],
    depth: 2,
    limit: 50,
  })
  return result.docs
})

/**
 * Fetch area guide entries, optionally filtered by category
 */
export async function getAreaGuide(category?: string) {
  const payload = await getPayloadClient()
  const where: Where = { ...statusFilter() }
  if (category) {
    where.category = { equals: category }
  }
  const result = await payload.find({
    collection: 'area-guide',
    where,
    sort: 'title',
    depth: 1,
    limit: 50,
  })
  return result.docs
}

/**
 * Fetch a page by slug
 */
export const getPageBySlug = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug }, ...statusFilter() },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] || null
})

export type SystemPage = {
  hero: {
    eyebrow?: string | null
    heading?: string | null
    headingAccent?: string | null
    intro?: string | null
  }
  callout: {
    eyebrow?: string | null
    text?: string | null
    buttonLabel?: string | null
    buttonUrl?: string | null
  }
  content: LexicalContent | null
  meta: { title?: string | null; description?: string | null; imageUrl?: string | null }
}

/**
 * Content for one of the fixed pages (history, family, area-guide, contact).
 *
 * Returns the Pages entry when one is published; otherwise the launch wording
 * from default-pages.ts, so the page never renders empty.
 */
export async function getSystemPage(slug: SystemPageSlug): Promise<SystemPage> {
  const page = await getPageBySlug(slug)
  const fallback: {
    hero: SystemPage['hero']
    callout?: SystemPage['callout']
    content?: LexicalContent
    meta: { title: string; description: string }
  } = DEFAULT_PAGES[slug]

  if (!page) {
    return {
      hero: fallback.hero,
      callout: fallback.callout ?? {},
      content: fallback.content ?? null,
      meta: fallback.meta,
    }
  }

  const metaImage = page.meta?.image
  return {
    hero: page.hero ?? {},
    callout: page.callout ?? {},
    content: page.content ?? null,
    meta: {
      title: page.meta?.title || fallback.meta.title,
      description: page.meta?.description || page.excerpt || fallback.meta.description,
      imageUrl: typeof metaImage === 'object' && metaImage !== null ? metaImage.url : null,
    },
  }
}

/**
 * Fetch site settings global
 */
export const getSiteSettings = cache(async () => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
})

/**
 * Fetch home page global
 */
export const getHomepage = cache(async () => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'homepage', depth: 2 })
})

/**
 * Submit an enquiry
 */
export async function createEnquiry(data: {
  name: string
  email: string
  phone?: string
  message: string
  arrivalDate?: string
  departureDate?: string
  guests?: number
  property?: string
  source?: 'website' | 'google' | 'referral' | 'other'
}) {
  const payload = await getPayloadClient()
  return payload.create({
    collection: 'enquiries',
    data,
  })
}
