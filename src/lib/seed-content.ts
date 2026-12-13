/**
 * Content seed — makes previously hard-coded wording editable in the admin.
 *
 * Run once per database (local, staging, production):
 *   pnpm seed:content
 * using the DATABASE_URL and PAYLOAD_SECRET of the database you want to seed.
 *
 * What it does — and it only ever ADDS, so it is safe to run again:
 *   ① Creates the History, Family, Area Guide and Contact entries under
 *      Content → Pages, filled with the wording the site launched with.
 *      A page that already exists is left exactly as it is.
 *   ② Copies the home page wording for Thomas Street House into that
 *      property's "Home page highlight" fields, if they are still empty.
 *
 * Nothing here changes what visitors see: the templates already fall back to
 * the same wording. It only gives editors something to edit.
 */

import 'dotenv/config'

import { getPayload } from 'payload'
import config from '@payload-config'
import { DEFAULT_PAGES, THOMAS_STREET_HOUSE_HIGHLIGHT } from './default-pages'
import type { PageDefaults } from './default-pages'

async function seed() {
  const payload = await getPayload({ config })

  // ── ① Pages ────────────────────────────────────────────────────────────────
  const pages: PageDefaults[] = Object.values(DEFAULT_PAGES)

  for (const page of pages) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: page.slug } },
      limit: 1,
      depth: 0,
    })

    if (existing.docs.length > 0) {
      console.log(`• Page "${page.slug}" already exists — left untouched`)
      continue
    }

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
    console.log(`✓ Created page "${page.slug}"`)
  }

  // ── ② Thomas Street House home page highlight ──────────────────────────────
  const { slug, heading, body } = THOMAS_STREET_HOUSE_HIGHLIGHT
  const found = await payload.find({
    collection: 'properties',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const property = found.docs[0]

  if (!property) {
    console.log(`• Property "${slug}" not found — skipped home page highlight`)
  } else if (property.highlight?.heading || property.highlight?.body) {
    console.log(`• Property "${slug}" already has a home page highlight — left untouched`)
  } else {
    await payload.update({
      collection: 'properties',
      id: property.id,
      data: { highlight: { ...property.highlight, heading, body } },
    })
    console.log(`✓ Added home page highlight to "${slug}"`)
  }

  console.log('\nDone.')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
