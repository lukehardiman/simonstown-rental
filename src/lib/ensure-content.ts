import type { Payload } from 'payload'

import { DEFAULT_PAGES, THOMAS_STREET_HOUSE_HIGHLIGHT } from './default-pages'
import type { PageDefaults } from './default-pages'

/**
 * Makes the fixed pages editable without anyone running a command.
 *
 * History, Family, Area Guide and Contact are built into the site, but an
 * editor can only change them once each has an entry under Content → Pages.
 * This runs whenever the CMS starts (payload.config.ts → onInit) — during
 * every build and on every server start — and creates whichever of the four
 * entries is missing, filled with the wording the site launched with.
 *
 * Rules it keeps:
 *   • It only ever ADDS. An entry that exists is never touched.
 *   • It never throws. A failure here must not take the site down; the
 *     templates fall back to the same wording when an entry is missing.
 *   • The home page highlight for Thomas Street House is filled in on the
 *     very first run only (no fixed page exists yet), so emptying it later
 *     stays emptied — "empty means hidden".
 */
export async function ensureEditableContent(payload: Payload): Promise<void> {
  try {
    const defaults: PageDefaults[] = Object.values(DEFAULT_PAGES)
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { in: defaults.map((page) => page.slug) } },
      depth: 0,
      limit: defaults.length,
      pagination: false,
    })
    const have = new Set(existing.docs.map((doc) => doc.slug))
    if (have.size === defaults.length) return

    const firstRun = have.size === 0

    for (const page of defaults) {
      if (have.has(page.slug)) continue
      try {
        await payload.create({
          collection: 'pages',
          data: {
            title: page.title,
            slug: page.slug,
            status: 'published',
            hero: page.hero,
            callout: page.callout,
            content: page.content,
            meta: page.meta,
          },
        })
        payload.logger.info(`Created the "${page.title}" entry under Pages so it can be edited`)
      } catch {
        // Several server instances start at once; another one created this
        // entry a moment ago and the unique slug refused the second copy.
      }
    }

    if (firstRun) await fillFirstHighlight(payload)
  } catch (err) {
    payload.logger.error({ err }, 'Could not prepare the fixed pages for editing')
  }
}

async function fillFirstHighlight(payload: Payload): Promise<void> {
  const { slug, heading, body } = THOMAS_STREET_HOUSE_HIGHLIGHT
  const found = await payload.find({
    collection: 'properties',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const property = found.docs[0]
  if (!property || property.highlight?.heading || property.highlight?.body) return

  await payload.update({
    collection: 'properties',
    id: property.id,
    data: { highlight: { ...property.highlight, heading, body } },
  })
  payload.logger.info(`Filled in the home page highlight for "${property.title}"`)
}
