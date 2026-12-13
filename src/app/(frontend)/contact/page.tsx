import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { Lines } from '@/components/ui/Text'
import { getProperties, getSiteSettings, getSystemPage } from '@/lib/payload'
import { systemPageMetadata } from '@/lib/metadata'

// ── Metadata ──────────────────────────────────────────────────────────────────
// Banner wording and Google listing: Content → Pages → "Contact & Booking" (slug: contact)
// Sidebar details and form messages: Site Settings → Contact / Enquiries

export function generateMetadata(): Promise<Metadata> {
  return systemPageMetadata('contact')
}

// ── Page ──────────────────────────────────────────────────────────────────────

type Props = {
  searchParams: Promise<{ property?: string }>
}

export default async function ContactPage({ searchParams }: Props) {
  const [{ property: propertySlug }, siteSettings, properties, { hero }] = await Promise.all([
    searchParams,
    getSiteSettings(),
    getProperties(),
    getSystemPage('contact'),
  ])
  const contact = siteSettings.contact ?? {}
  const whatsapp = contact.whatsapp ?? null
  // Only acknowledge a ?property= value that matches a real, visible property
  const property = properties.find((p) => p.slug === propertySlug) ?? null

  return (
    <>
      <Header variant="light" />

      <main>

        {/* ═══════ PAGE HEADER ═══════ */}
        <section className="bg-stone-50 border-b border-stone-200 pt-[calc(var(--header-height)+3rem)] pb-12 md:pb-16">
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
              <p className="text-fluid-lg text-navy-600 leading-relaxed max-w-2xl mx-auto">
                <Lines text={hero.intro} />
              </p>
            )}
          </div>
        </section>

        {/* ═══════ FORM + CONTACT DETAILS ═══════ */}
        <section className="section-padding bg-white">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

              {/* ── Form (wider column) ── */}
              <div className="lg:col-span-2">

                {/* Property context banner */}
                {property && (
                  <div className="flex items-center gap-3 bg-sea-50 border border-sea-200 rounded-lg px-5 py-4 mb-8">
                    <svg
                      className="w-4 h-4 text-sea-600 flex-shrink-0"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.5-2-4.5-4.5-4.5z" />
                      <circle cx="8" cy="6" r="1.5" />
                    </svg>
                    <p className="text-sm text-navy-700">
                      Enquiring about{' '}
                      <span className="font-semibold text-navy-950">{property.title}</span>
                      {' '}—{' '}
                      <Link href={`/property/${property.slug}`} className="text-sea-600 hover:text-sea-700 underline underline-offset-2">
                        back to property
                      </Link>
                    </p>
                  </div>
                )}

                <EnquiryForm
                  properties={properties.map((p) => ({ slug: p.slug, title: p.title }))}
                  defaultProperty={property?.slug}
                  successHeading={siteSettings.enquiries?.successHeading}
                  successText={siteSettings.enquiries?.successText}
                  contactEmail={contact.email}
                />
              </div>

              {/* ── Contact details sidebar ── */}
              <aside className="lg:col-span-1">
                <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] space-y-8">

                  {/* Direct contact */}
                  <div>
                    <h2 className="text-fluid-lg font-display mb-5">Direct contact</h2>
                    <div className="space-y-4">

                      {contact.email && (
                        <ContactDetail
                          label="Email"
                          href={`mailto:${contact.email}`}
                          display={contact.email}
                          icon={<EmailIcon />}
                        />
                      )}

                      {contact.phone && (
                        <ContactDetail
                          label="Phone"
                          href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                          display={contact.phone}
                          icon={<PhoneIcon />}
                        />
                      )}

                      {whatsapp && (
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 text-sea-500 flex-shrink-0"><WhatsAppIcon /></span>
                          <div>
                            <p className="text-xs text-navy-400 uppercase tracking-wide-caps font-medium mb-0.5">
                              WhatsApp
                            </p>
                            <WhatsAppButton
                              number={whatsapp}
                              message={contact.whatsappMessage}
                              className="text-sm font-medium text-navy-800 hover:text-sea-600 transition-colors cursor-pointer bg-transparent border-0 p-0"
                            >
                              Message us on WhatsApp
                            </WhatsAppButton>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Location */}
                  {(contact.locationLines || contact.addressNote) && (
                    <div className="pt-8 border-t border-stone-200">
                      <h2 className="text-fluid-lg font-display mb-5">Location</h2>
                      {contact.locationLines && (
                        <div className="flex items-start gap-3">
                          <svg
                            className="w-4 h-4 text-sea-500 flex-shrink-0 mt-1"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.5-2-4.5-4.5-4.5z" />
                            <circle cx="8" cy="6" r="1.5" />
                          </svg>
                          <address className="not-italic text-sm text-navy-600 leading-relaxed">
                            <Lines text={contact.locationLines} />
                          </address>
                        </div>
                      )}
                      {contact.addressNote && (
                        <p className="mt-4 text-sm text-navy-500">{contact.addressNote}</p>
                      )}
                    </div>
                  )}

                  {/* Response time note */}
                  {contact.responseTimeText && (
                    <div className="pt-8 border-t border-stone-200">
                      <div className="bg-stone-50 rounded-lg p-5">
                        {contact.responseTimeHeading && (
                          <p className="text-sm font-semibold text-navy-800 mb-2">
                            {contact.responseTimeHeading}
                          </p>
                        )}
                        <p className="text-sm text-navy-600 leading-relaxed">
                          <Lines text={contact.responseTimeText} />
                        </p>
                      </div>
                    </div>
                  )}

                </div>
              </aside>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function ContactDetail({
  label,
  href,
  display,
  icon,
  external = false,
}: {
  label: string
  href: string
  display: string
  icon: React.ReactNode
  external?: boolean
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-sea-500 flex-shrink-0">{icon}</span>
      <div>
        <p className="text-xs text-navy-400 uppercase tracking-wide-caps font-medium mb-0.5">
          {label}
        </p>
        <a
          href={href}
          className="text-sm font-medium text-navy-800 hover:text-sea-600 transition-colors underline-offset-2 hover:underline"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {display}
        </a>
      </div>
    </div>
  )
}

function EmailIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" />
      <path d="M1.5 5.5l6.5 4 6.5-4" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 2h2.2l1 3-1.4 1.1a7.5 7.5 0 0 0 4.6 4.6L11 9.3l3 1v2.2a1.5 1.5 0 0 1-1.5 1.5A10.5 10.5 0 0 1 2 3.5 1.5 1.5 0 0 1 3.5 2z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 1.5a6.5 6.5 0 0 1 5.63 9.78l.87 2.97-3.06-.86A6.5 6.5 0 1 1 8 1.5z" />
      <path d="M6 6.5c.17.5.5 1.5 1.5 2s1.83.67 2.5.5" />
    </svg>
  )
}
