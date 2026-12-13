import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Lines } from '@/components/ui/Text'
import { getProperties, getSiteSettings } from '@/lib/payload'
import type { Media } from '@/payload-types'

/**
 * Property list — /property
 *
 * Shows every published property as a card. While only one property is
 * published there is nothing to choose between, so visitors are sent straight
 * to that property and this page stays out of the menu and the sitemap.
 */

function isMedia(v: string | Media | null | undefined): v is Media {
  return typeof v === 'object' && v !== null
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const copy = settings.propertyPage ?? {}
  return {
    title: copy.listHeading || 'Our Houses',
    description: copy.listIntro || undefined,
    alternates: { canonical: '/property' },
  }
}

export default async function PropertyListPage() {
  const [properties, settings] = await Promise.all([getProperties(), getSiteSettings()])

  if (properties.length === 0) redirect('/')
  if (properties.length === 1) redirect(`/property/${properties[0].slug}`)

  const copy = settings.propertyPage ?? {}

  return (
    <>
      <Header variant="light" />

      <main>
        {/* ═══════ PAGE HEADER ═══════ */}
        <section className="pt-[calc(var(--header-height)+4rem)] pb-16 bg-stone-50">
          <div className="container-narrow text-center">
            {copy.listEyebrow && (
              <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-sea-600 mb-4">
                {copy.listEyebrow}
              </p>
            )}
            <h1 className="mb-6">{copy.listHeading || 'Our Houses'}</h1>
            {copy.listIntro && (
              <p className="text-fluid-lg text-navy-700 max-w-2xl mx-auto leading-relaxed">
                <Lines text={copy.listIntro} />
              </p>
            )}
          </div>
        </section>

        {/* ═══════ PROPERTY CARDS ═══════ */}
        <section className="section-padding bg-white">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {properties.map((property, index) => {
                const hero = isMedia(property.heroImage) ? property.heroImage : null
                const href = `/property/${property.slug}`
                const { details } = property

                return (
                  <article
                    key={property.id}
                    className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col border border-stone-200"
                  >
                    <Link
                      href={href}
                      className="block relative aspect-[3/2] bg-stone-200 overflow-hidden"
                    >
                      {hero?.url ? (
                        <Image
                          src={hero.url}
                          alt={hero.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          priority={index < 2}
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-sea-100 to-stone-200 flex items-center justify-center text-stone-400 text-sm">
                          Photos coming soon
                        </div>
                      )}
                    </Link>

                    <div className="p-6 md:p-8 flex flex-col flex-1">
                      <h2 className="text-fluid-2xl mb-3">
                        <Link href={href} className="hover:text-sea-600 transition-colors">
                          {property.title}
                        </Link>
                      </h2>

                      {property.excerpt && (
                        <p className="text-navy-600 leading-relaxed mb-6">{property.excerpt}</p>
                      )}

                      <div className="grid grid-cols-3 gap-6 py-5 border-y border-stone-200 mb-6 mt-auto">
                        <Spec label="Bedrooms" value={details.bedrooms} />
                        <Spec label="Bathrooms" value={details.bathrooms} />
                        <Spec label="Sleeps" value={details.sleeps} />
                      </div>

                      {copy.listButtonLabel && (
                        <Link href={href} className="btn-secondary self-start">
                          {copy.listButtonLabel}
                        </Link>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

function Spec({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-fluid-2xl font-display text-sea-600">{value}</p>
      <p className="text-sm text-navy-500">{label}</p>
    </div>
  )
}
