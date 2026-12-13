import Link from 'next/link'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Lines } from '@/components/ui/Text'
import type { SystemPage } from '@/lib/payload'
import { cn } from '@/lib/utils'

/**
 * Shared layout for the long-read pages (History, Family, and any extra page
 * created under Content → Pages): coloured banner, rich-text body, closing
 * strip linking to another page.
 *
 * All wording comes from the Pages entry. Only the colour scheme is decided
 * here.
 */

const THEMES = {
  navy: {
    section: 'bg-navy-950',
    eyebrow: 'text-sea-400',
    accent: 'text-sea-300',
    texture: (
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,_rgba(46,145,165,0.4),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_rgba(46,145,165,0.2),_transparent_50%)]" />
      </div>
    ),
  },
  fynbos: {
    section: 'bg-fynbos-800',
    eyebrow: 'text-fynbos-300',
    accent: 'text-fynbos-300',
    texture: (
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_60%,_rgba(222,116,45,0.5),_transparent_60%)]" />
      </div>
    ),
  },
}

export function StoryPage({
  page,
  theme,
  enquiryButton = false,
}: {
  page: Pick<SystemPage, 'hero' | 'content' | 'callout'>
  theme: keyof typeof THEMES
  /** Show a "Make an Enquiry" button under the main text. */
  enquiryButton?: boolean
}) {
  const { hero, content, callout } = page
  const t = THEMES[theme]

  return (
    <>
      <Header variant="light" />

      <main>
        {/* ═══════ HERO ═══════ */}
        <section
          className={cn(
            'pt-[calc(var(--header-height)+5rem)] pb-16 text-white relative overflow-hidden',
            t.section,
          )}
        >
          {t.texture}

          <div className="container-narrow relative z-10">
            {hero.eyebrow && (
              // Template string rather than cn(): tailwind-merge mistakes the custom
              // `text-fluid-sm` size for a colour and drops it when a text colour follows.
              <p
                className={`font-body text-fluid-sm font-medium tracking-wide-caps uppercase mb-4 ${t.eyebrow}`}
              >
                {hero.eyebrow}
              </p>
            )}
            <h1 className="text-white mb-6">
              {hero.heading}
              {hero.heading && hero.headingAccent && <br />}
              {hero.headingAccent && <span className={t.accent}>{hero.headingAccent}</span>}
            </h1>
            {hero.intro && (
              <p className="text-fluid-lg text-white/75 max-w-2xl leading-relaxed">
                <Lines text={hero.intro} />
              </p>
            )}
          </div>
        </section>

        {/* ═══════ CONTENT ═══════ */}
        <section className="section-padding bg-stone-50">
          <div className="container-narrow">
            {content && (
              <div className="prose-rental">
                <RichText data={content} />
              </div>
            )}

            {enquiryButton && (
              <div className="mt-10">
                <Link href="/contact" className="btn-primary">
                  Make an Enquiry
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* ═══════ CROSS-LINK ═══════ */}
        {callout.text && (
          <section className="section-padding-sm bg-white border-t border-stone-200">
            <div className="container-narrow">
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                <div>
                  {callout.eyebrow && (
                    <p className="text-fluid-sm font-medium text-navy-500 uppercase tracking-wide-caps mb-1">
                      {callout.eyebrow}
                    </p>
                  )}
                  <p className="text-navy-700">{callout.text}</p>
                </div>
                {callout.buttonLabel && callout.buttonUrl && (
                  <Link
                    href={callout.buttonUrl}
                    className="btn-secondary whitespace-nowrap flex-shrink-0"
                  >
                    {callout.buttonLabel}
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
