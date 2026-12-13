import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Lines } from '@/components/ui/Text'
import { getAreaGuide, getAreaGuideBySlug, getSystemPage, hasRichText } from '@/lib/payload'
import { getNavigation } from '@/lib/navigation'
import { CATEGORY_LABELS } from '@/lib/labels'
import type { Media } from '@/payload-types'

/**
 * Area guide entry — /area-guide/<slug>
 *
 * An entry only gets its own page once its Full Article has text. Entries
 * without one stay as cards on the Area Guide page, so the site never
 * publishes a near-empty page for search engines to find.
 */

const BASE_URL = 'https://simonstownrental.com'

type Props = { params: Promise<{ slug: string }> }

function isMedia(v: string | Media | null | undefined): v is Media {
  return typeof v === 'object' && v !== null
}

async function getEntryWithArticle(slug: string) {
  const entry = await getAreaGuideBySlug(slug)
  return entry && hasRichText(entry.content) ? entry : null
}

export async function generateStaticParams() {
  const entries = await getAreaGuide()
  return entries.filter((e) => hasRichText(e.content)).map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = await getEntryWithArticle(slug)
  if (!entry) return {}

  const metaImage = isMedia(entry.meta?.image) ? entry.meta.image : null
  const image = metaImage ?? (isMedia(entry.featuredImage) ? entry.featuredImage : null)
  const title = entry.meta?.title || entry.title
  const description = entry.meta?.description || entry.excerpt || undefined

  return {
    title,
    description,
    alternates: { canonical: `/area-guide/${entry.slug}` },
    openGraph: {
      type: 'article',
      locale: 'en_ZA',
      title,
      description,
      ...(image?.url && { images: [{ url: image.url, alt: image.alt }] }),
    },
  }
}

export default async function AreaGuideEntryPage({ params }: Props) {
  const { slug } = await params
  const [entry, nav, guidePage] = await Promise.all([
    getEntryWithArticle(slug),
    getNavigation(),
    getSystemPage('area-guide'),
  ])
  if (!entry) notFound()

  const { settings, properties, propertiesHref, viewPropertiesLabel } = nav
  const copy = settings.areaGuidePage ?? {}
  const image = isMedia(entry.featuredImage) ? entry.featuredImage : null
  const guideName = guidePage.hero.heading || 'Area Guide'
  const { website, phone, latitude, longitude } = entry.location ?? {}
  const url = `${BASE_URL}/area-guide/${entry.slug}`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: entry.title,
      description: entry.meta?.description || entry.excerpt || undefined,
      ...(image?.url && { image: image.url }),
      datePublished: entry.createdAt,
      dateModified: entry.updatedAt,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: settings.siteName, url: BASE_URL },
      publisher: { '@type': 'Organization', name: settings.siteName, url: BASE_URL },
      ...(latitude != null &&
        longitude != null && {
          about: {
            '@type': 'Place',
            name: entry.title,
            geo: { '@type': 'GeoCoordinates', latitude, longitude },
          },
        }),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: guideName, item: `${BASE_URL}/area-guide` },
        { '@type': 'ListItem', position: 2, name: entry.title, item: url },
      ],
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header variant="light" />

      <main>
        {/* ═══════ PAGE HEADER ═══════ */}
        <section className="pt-[calc(var(--header-height)+3rem)] pb-12 bg-stone-50">
          <div className="container-narrow">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-navy-500">
              <Link href="/area-guide" className="hover:text-sea-600 transition-colors">
                &larr; {guideName}
              </Link>
            </nav>
            <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-sea-600 mb-4">
              {CATEGORY_LABELS[entry.category]}
            </p>
            <h1 className="mb-6">{entry.title}</h1>
            {entry.excerpt && (
              <p className="text-fluid-lg text-navy-700 leading-relaxed">{entry.excerpt}</p>
            )}
          </div>
        </section>

        {/* ═══════ ARTICLE ═══════ */}
        <section className="section-padding-sm bg-white">
          <div className="container-narrow">
            {image?.url && (
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-stone-100 mb-12">
                <Image
                  src={image.url}
                  alt={image.alt ?? entry.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 48rem"
                  priority
                />
              </div>
            )}

            <div className="prose-rental">
              <RichText data={entry.content!} />
            </div>

            {/* Insider tip */}
            {entry.insiderTip && (
              <aside className="mt-12 bg-fynbos-50 border border-fynbos-100 rounded-xl p-6">
                {copy.tipHeading && (
                  <p className="text-xs font-semibold tracking-wide-caps uppercase text-fynbos-600 mb-2">
                    {copy.tipHeading}
                  </p>
                )}
                <p className="text-fynbos-900 leading-relaxed italic">
                  <Lines text={entry.insiderTip} />
                </p>
              </aside>
            )}

            {/* Practical details */}
            {(website || phone) && (
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-navy-600">
                {website && (
                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sea-600 hover:text-sea-700 underline underline-offset-2"
                  >
                    {website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                  </a>
                )}
                {phone && (
                  <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:text-sea-600">
                    {phone}
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ═══════ STAY NEARBY ═══════ */}
        {properties.length > 0 && (copy.stayHeading || copy.stayText) && (
          <section className="section-padding bg-navy-950 text-white">
            <div className="container-narrow text-center">
              {copy.stayEyebrow && (
                <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-sea-400 mb-4 mx-auto">
                  {copy.stayEyebrow}
                </p>
              )}
              {copy.stayHeading && <h2 className="text-white mb-6">{copy.stayHeading}</h2>}
              {copy.stayText && (
                <p className="text-fluid-base text-white/70 max-w-xl mx-auto mb-10">
                  <Lines text={copy.stayText} />
                </p>
              )}
              <div className="flex flex-wrap justify-center gap-4">
                <Link href={propertiesHref} className="btn-primary">
                  {copy.stayPrimaryLabel || viewPropertiesLabel}
                </Link>
                {copy.staySecondaryLabel && (
                  <Link
                    href="/contact"
                    className="btn border-2 border-white/30 text-white hover:bg-white hover:text-navy-950"
                  >
                    {copy.staySecondaryLabel}
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  )
}
