import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Lines, Paragraphs } from '@/components/ui/Text'
import { getAreaGuide, getHomepage, hasRichText } from '@/lib/payload'
import { getNavigation } from '@/lib/navigation'
import { CATEGORY_LABELS } from '@/lib/labels'
import { cn } from '@/lib/utils'
import type { Media, PropertyImage, AreaGuide, Property } from '@/payload-types'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

// ── Type guards ────────────────────────────────────────────────────────────────

function isMedia(v: string | Media | null | undefined): v is Media {
  return typeof v === 'object' && v !== null
}

function isPropertyImage(v: string | PropertyImage | null | undefined): v is PropertyImage {
  return typeof v === 'object' && v !== null
}

function isAreaGuide(v: string | AreaGuide | null | undefined): v is AreaGuide {
  return typeof v === 'object' && v !== null
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function HomePage() {
  const [home, allEntries, nav] = await Promise.all([
    getHomepage(),
    getAreaGuide(),
    getNavigation(),
  ])
  const { settings, properties, multiple, propertiesHref, viewPropertiesLabel } = nav
  const { hero: heroCopy, welcome, properties: propertiesCopy, area, story, cta } = home

  const homepageHero = isMedia(settings?.homepageHeroImage) ? settings.homepageHeroImage : null
  const propertyHero = isMedia(properties[0]?.heroImage) ? properties[0].heroImage : null
  const hero = homepageHero ?? propertyHero

  // Editor's picks if set, otherwise the first three entries
  const featured = (area?.featured ?? []).filter(isAreaGuide)
  const areaEntries = (featured.length > 0 ? featured : allEntries).slice(0, 3)

  return (
    <>
      <Header />

      <main>
        {/* ═══════ HERO ═══════ */}
        <section className="relative min-h-[100svh] flex items-end pb-16 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* Bottom gradient — lifts the headline, intro and buttons off the photo
                while leaving the sky untouched */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-navy-950/80 via-navy-950/40 via-45% to-transparent to-80%" />
            {hero?.url ? (
              <Image
                src={hero.url}
                alt={hero.alt}
                fill
                className="object-cover"
                priority
                quality={85}
                sizes="100vw"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-sea-800 via-navy-900 to-sea-950" />
            )}
          </div>

          <div className="container-site relative z-20">
            <div className="max-w-3xl stagger-children">
              {heroCopy?.eyebrow && (
                <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-sea-300 mb-4">
                  {heroCopy.eyebrow}
                </p>
              )}
              <h1 className="text-white mb-6">
                {heroCopy?.heading}
                {heroCopy?.heading && heroCopy?.headingAccent && <br />}
                {heroCopy?.headingAccent && (
                  <span className="text-sea-300">{heroCopy.headingAccent}</span>
                )}
              </h1>
              {heroCopy?.intro && (
                <p className="text-fluid-lg text-white/80 max-w-xl mb-10 leading-relaxed">
                  <Lines text={heroCopy.intro} />
                </p>
              )}
              <div className="flex flex-wrap gap-4">
                {properties.length > 0 && (
                  <Link href={propertiesHref} className="btn-primary">
                    {heroCopy?.primaryCtaLabel || viewPropertiesLabel}
                  </Link>
                )}
                {heroCopy?.secondaryCtaLabel && (
                  <Link
                    href="/contact"
                    className="btn border-2 border-white text-white hover:bg-white hover:text-navy-950"
                  >
                    {heroCopy.secondaryCtaLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:block">
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2.5 bg-white/60 rounded-full animate-bounce" />
            </div>
          </div>
        </section>

        {/* ═══════ INTRODUCTION ═══════ */}
        {(welcome?.heading || welcome?.body) && (
          <section className="section-padding bg-stone-50">
            <div className="container-narrow text-center">
              {welcome.eyebrow && (
                <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-sea-600 mb-4">
                  {welcome.eyebrow}
                </p>
              )}
              {welcome.heading && <h2 className="mb-8">{welcome.heading}</h2>}
              <Paragraphs
                text={welcome.body}
                className="text-fluid-lg text-navy-700 mx-auto max-w-2xl leading-relaxed [&:not(:last-child)]:mb-6"
              />
            </div>
          </section>
        )}

        {/* ═══════ PROPERTIES ═══════ */}
        {properties.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-site">
              {/* Section heading — only needed once there is more than one house */}
              {multiple && (propertiesCopy?.heading || propertiesCopy?.eyebrow) && (
                <div className="text-center mb-16">
                  {propertiesCopy.eyebrow && (
                    <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-fynbos-500 mb-4 mx-auto">
                      {propertiesCopy.eyebrow}
                    </p>
                  )}
                  {propertiesCopy.heading && <h2>{propertiesCopy.heading}</h2>}
                </div>
              )}

              <div className="space-y-20 lg:space-y-28">
                {properties.map((property, index) => (
                  <PropertyHighlight
                    key={property.id}
                    property={property}
                    // With several houses, alternate photo left / photo right
                    flip={index % 2 === 1}
                    eyebrowFallback={
                      multiple
                        ? property.title
                        : settings.header?.propertiesLabelSingular || 'The House'
                    }
                    // A single house needs no name above its own heading
                    headingLevel={multiple ? 'h3' : 'h2'}
                    buttonLabel={propertiesCopy?.buttonLabel}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════ AREA HIGHLIGHTS ═══════ */}
        {areaEntries.length > 0 && (
          <section className="section-padding bg-stone-50 relative grain">
            <div className="container-site relative z-10">
              <div className="text-center mb-16">
                {area?.eyebrow && (
                  <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-sea-600 mb-4 mx-auto">
                    {area.eyebrow}
                  </p>
                )}
                {area?.heading && <h2 className="mb-4">{area.heading}</h2>}
                {area?.body && (
                  <p className="text-fluid-base text-navy-600 max-w-xl mx-auto">
                    <Lines text={area.body} />
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {areaEntries.map((entry) => {
                  const img = isMedia(entry.featuredImage) ? entry.featuredImage : null
                  const imgSrc = img?.url ?? img?.sizes?.medium?.url ?? null

                  const href = hasRichText(entry.content) ? `/area-guide/${entry.slug}` : null

                  return (
                    <div
                      key={entry.id}
                      className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <div className="aspect-[4/3] bg-stone-200 relative overflow-hidden">
                        {imgSrc ? (
                          <Image
                            src={imgSrc}
                            alt={img?.alt ?? entry.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-sea-100 to-stone-200 flex items-center justify-center text-stone-400 text-sm">
                            {entry.title}
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <p className="text-xs font-medium tracking-wide-caps uppercase text-fynbos-500 mb-2">
                          {CATEGORY_LABELS[entry.category]}
                        </p>
                        <h3 className="text-fluid-lg mb-2">
                          {href ? (
                            <Link
                              href={href}
                              className="hover:text-sea-600 transition-colors after:absolute after:inset-0"
                            >
                              {entry.title}
                            </Link>
                          ) : (
                            entry.title
                          )}
                        </h3>
                        {entry.excerpt && (
                          <p className="text-sm text-navy-600 leading-relaxed line-clamp-3">
                            {entry.excerpt}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {area?.buttonLabel && (
                <div className="text-center mt-12">
                  <Link href="/area-guide" className="btn-secondary">
                    {area.buttonLabel}
                  </Link>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ═══════ FAMILY STORY TEASER ═══════ */}
        {(story?.heading || story?.body) && (
          <section className="section-padding bg-navy-950 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(46,145,165,0.3),_transparent_60%)]" />
            </div>
            <div className="container-narrow relative z-10 text-center">
              {story.eyebrow && (
                <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-sea-400 mb-4">
                  {story.eyebrow}
                </p>
              )}
              {story.heading && <h2 className="text-white mb-6">{story.heading}</h2>}
              <Paragraphs
                text={story.body}
                className="text-fluid-lg text-white/70 max-w-2xl mx-auto mb-6 last-of-type:mb-10"
              />
              {story.buttonLabel && (
                <Link
                  href={story.buttonUrl || '/family'}
                  className="btn border-2 border-white/30 text-white hover:bg-white hover:text-navy-950 transition-all"
                >
                  {story.buttonLabel}
                </Link>
              )}
            </div>
          </section>
        )}

        {/* ═══════ CTA ═══════ */}
        {(cta?.heading || cta?.body) && (
          <section className="section-padding bg-sea-600 text-white">
            <div className="container-narrow text-center">
              {cta.heading && <h2 className="text-white mb-4">{cta.heading}</h2>}
              {cta.body && (
                <p className="text-fluid-base text-white/80 max-w-lg mx-auto mb-8">
                  <Lines text={cta.body} />
                </p>
              )}
              <div className="flex flex-wrap justify-center gap-4">
                {cta.primaryLabel && (
                  <Link
                    href="/contact"
                    className="btn bg-white text-sea-700 hover:bg-stone-50 font-semibold"
                  >
                    {cta.primaryLabel}
                  </Link>
                )}
                {properties.length > 0 && (
                  <Link
                    href={propertiesHref}
                    className="btn border-2 border-white text-white hover:bg-white/10"
                  >
                    {cta.secondaryLabel || viewPropertiesLabel}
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

// ── Property highlight ────────────────────────────────────────────────────────

/**
 * One house on the home page: its first three gallery photos beside a heading,
 * short text and key specs. Wording comes from the property's "Home page
 * highlight" fields, falling back to its name and short description.
 */
function PropertyHighlight({
  property,
  flip,
  eyebrowFallback,
  headingLevel: Heading,
  buttonLabel,
}: {
  property: Property
  flip: boolean
  eyebrowFallback: string
  headingLevel: 'h2' | 'h3'
  buttonLabel?: string | null
}) {
  const images = (property.gallery ?? [])
    .slice(0, 3)
    .map((item) => {
      const img = isPropertyImage(item.image) ? item.image : null
      const src = img?.url ?? img?.sizes?.card?.url ?? null
      return src ? { src, alt: item.caption ?? img?.alt ?? property.title } : null
    })
    .filter((img): img is { src: string; alt: string } => img !== null)

  const { highlight, details } = property
  const eyebrow = highlight?.eyebrow || eyebrowFallback
  const heading = highlight?.heading || property.title
  const body = highlight?.body || property.excerpt

  const placeholders = ['Property exterior', 'Living area', 'View']
  const placeholderTints = [
    'from-sea-100 to-stone-200',
    'from-sea-50 to-stone-200',
    'from-fynbos-50 to-stone-200',
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* Image grid — gallery[0], gallery[1], gallery[2] only */}
      <div className={cn('grid grid-cols-2 gap-4', flip && 'lg:order-2')}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              'rounded-lg bg-stone-200 overflow-hidden relative',
              i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square',
            )}
          >
            {images[i] ? (
              <Image
                src={images[i].src}
                alt={images[i].alt}
                fill
                className="object-cover"
                sizes={
                  i === 0 ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 1024px) 50vw, 25vw'
                }
              />
            ) : (
              <div
                className={cn(
                  'absolute inset-0 bg-gradient-to-br flex items-center justify-center text-stone-400 text-sm',
                  placeholderTints[i],
                )}
              >
                {placeholders[i]}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Text */}
      <div>
        <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-fynbos-500 mb-4">
          {eyebrow}
        </p>
        <Heading className={cn('mb-6', Heading === 'h3' && 'text-fluid-3xl')}>
          <Lines text={heading} />
        </Heading>
        <div className="prose-rental">
          <Paragraphs text={body} />
        </div>

        {/* Key specs */}
        <div className="grid grid-cols-3 gap-6 mt-8 mb-8 py-6 border-y border-stone-200">
          <div>
            <p className="text-fluid-2xl font-display text-sea-600">{details.bedrooms}</p>
            <p className="text-sm text-navy-500">Bedrooms</p>
          </div>
          <div>
            <p className="text-fluid-2xl font-display text-sea-600">{details.bathrooms}</p>
            <p className="text-sm text-navy-500">Bathrooms</p>
          </div>
          <div>
            <p className="text-fluid-2xl font-display text-sea-600">{details.sleeps}</p>
            <p className="text-sm text-navy-500">Sleeps</p>
          </div>
        </div>

        {buttonLabel && (
          <Link href={`/property/${property.slug}`} className="btn-secondary">
            {buttonLabel}
          </Link>
        )}
      </div>
    </div>
  )
}
