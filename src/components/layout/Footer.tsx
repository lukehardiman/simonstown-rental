import Link from 'next/link'
import { getNavigation } from '@/lib/navigation'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

export async function Footer() {
  const currentYear = new Date().getFullYear()
  const { settings, footerLinks } = await getNavigation()
  const { header, footer, contact, social } = settings
  const whatsapp = contact?.whatsapp ?? null

  const socialLinks = [
    { label: 'Instagram', href: social?.instagram },
    { label: 'Facebook', href: social?.facebook },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href))

  return (
    <footer className="bg-navy-950 text-white/80 mt-auto">
      <div className="container-site section-padding-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span className="font-display text-fluid-xl text-white tracking-display">
                {header?.logoLine1}
              </span>
              <span className="block text-sm font-body font-light tracking-wide-caps uppercase text-sea-400">
                {header?.logoLine2}
              </span>
            </Link>
            {footer?.blurb && (
              <p className="mt-4 text-sm leading-relaxed max-w-xs text-white/60">{footer.blurb}</p>
            )}
          </div>

          {/* Navigation */}
          <div>
            {footer?.exploreHeading && (
              <h3 className="font-body text-sm font-semibold tracking-wide-caps uppercase text-white/40 mb-4">
                {footer.exploreHeading}
              </h3>
            )}
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <Link
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  className="text-sm hover:text-sea-300 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            {footer?.contactHeading && (
              <h3 className="font-body text-sm font-semibold tracking-wide-caps uppercase text-white/40 mb-4">
                {footer.contactHeading}
              </h3>
            )}
            <div className="flex flex-col gap-3 text-sm">
              {contact?.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-sea-300 transition-colors"
                >
                  {contact.email}
                </a>
              )}
              {contact?.phone && (
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                  className="hover:text-sea-300 transition-colors"
                >
                  {contact.phone}
                </a>
              )}
              {whatsapp && (
                <WhatsAppButton
                  number={whatsapp}
                  message={contact?.whatsappMessage}
                  className="text-left hover:text-sea-300 transition-colors cursor-pointer bg-transparent border-0 p-0 text-sm text-white/80"
                >
                  WhatsApp
                </WhatsAppButton>
              )}
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sea-300 transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            &copy; {currentYear} {settings.siteName}. All rights reserved.
          </p>
          {footer?.locationLine && <p className="text-xs text-white/30">{footer.locationLine}</p>}
        </div>
      </div>
    </footer>
  )
}
