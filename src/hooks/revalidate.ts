import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * On-demand revalidation so CMS edits go live without a redeploy.
 *
 * revalidatePath only works inside a Next.js request. Seed scripts run these
 * hooks from plain Node, where it throws — that is safe to ignore because
 * there is no page cache to clear in that process.
 */
function revalidate(path: string, type?: 'layout' | 'page') {
  try {
    revalidatePath(path, type)
  } catch {
    // Not running inside Next.js (seed script, test) — nothing to revalidate.
  }
}

/**
 * Properties feed the header menu, footer, home page and property list, so
 * any change invalidates the whole front end. (The sitemap is rendered on
 * every request, so it needs no revalidation.)
 */
export const revalidateProperty: CollectionAfterChangeHook = ({ doc }) => {
  revalidate('/', 'layout')
  return doc
}

export const revalidatePropertyDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidate('/', 'layout')
  return doc
}

export const revalidateAreaGuide: CollectionAfterChangeHook = ({ doc, previousDoc }) => {
  revalidate('/area-guide')
  revalidate(`/area-guide/${doc.slug}`)
  if (previousDoc?.slug && previousDoc.slug !== doc.slug) {
    revalidate(`/area-guide/${previousDoc.slug}`)
  }
  revalidate('/')
  return doc
}

export const revalidateAreaGuideDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidate('/area-guide')
  revalidate(`/area-guide/${doc.slug}`)
  revalidate('/')
  return doc
}

export const revalidatePage: CollectionAfterChangeHook = ({ doc, previousDoc }) => {
  revalidate(`/${doc.slug}`)
  if (previousDoc?.slug && previousDoc.slug !== doc.slug) {
    revalidate(`/${previousDoc.slug}`)
  }
  return doc
}

export const revalidatePageDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidate(`/${doc.slug}`)
  return doc
}

export const revalidateSiteSettings: GlobalAfterChangeHook = ({ doc }) => {
  revalidate('/', 'layout')
  return doc
}

export const revalidateHomepage: GlobalAfterChangeHook = ({ doc }) => {
  revalidate('/')
  return doc
}
