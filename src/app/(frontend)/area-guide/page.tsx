import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AreaGuideFilter } from '@/components/ui/AreaGuideFilter'
import { Lines } from '@/components/ui/Text'
import { getAreaGuide, getSystemPage, hasRichText } from '@/lib/payload'
import { systemPageMetadata } from '@/lib/metadata'

// Banner wording and Google listing: Content → Pages → "Area Guide" (slug: area-guide)

export function generateMetadata(): Promise<Metadata> {
  return systemPageMetadata('area-guide')
}

export default async function AreaGuidePage() {
  const [entries, { hero }] = await Promise.all([getAreaGuide(), getSystemPage('area-guide')])

  return (
    <>
      <Header variant="light" />

      <main>
        {/* ═══════ PAGE HEADER ═══════ */}
        <section className="pt-[calc(var(--header-height)+4rem)] pb-16 bg-stone-50">
          <div className="container-narrow text-center">
            {hero.eyebrow && (
              <p className="font-body text-fluid-sm font-medium tracking-wide-caps uppercase text-sea-600 mb-4">
                {hero.eyebrow}
              </p>
            )}
            <h1 className="mb-6">
              {hero.heading}
              {hero.heading && hero.headingAccent && <br />}
              {hero.headingAccent && <span className="text-sea-600">{hero.headingAccent}</span>}
            </h1>
            {hero.intro && (
              <p className="text-fluid-lg text-navy-700 max-w-2xl mx-auto leading-relaxed">
                <Lines text={hero.intro} />
              </p>
            )}
          </div>
        </section>

        {/* ═══════ FILTER + GRID ═══════ */}
        <section className="section-padding bg-white">
          <div className="container-site">
            <AreaGuideFilter
              // The article text is not needed for the cards — keep it out of
              // the data sent to the browser, and pass only "has its own page".
              entries={entries.map((entry) => ({
                ...entry,
                content: null,
                hasArticle: hasRichText(entry.content),
              }))}
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
