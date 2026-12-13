import { getNavigation } from '@/lib/navigation'
import { HeaderClient } from './HeaderClient'

type HeaderProps = {
  variant?: 'transparent' | 'light'
}

/**
 * Site header. Loads the menu, logo wording, button and announcement banner
 * from the CMS on the server, then hands them to the interactive client
 * component (scroll state, mobile menu).
 */
export async function Header({ variant = 'transparent' }: HeaderProps) {
  const { settings, headerLinks } = await getNavigation()
  const header = settings.header
  const announcement = settings.announcement

  return (
    <HeaderClient
      variant={variant}
      navigation={headerLinks}
      logo={{ line1: header?.logoLine1 ?? '', line2: header?.logoLine2 ?? '' }}
      cta={header?.ctaLabel ? { label: header.ctaLabel, href: header.ctaUrl || '/contact' } : null}
      announcement={
        announcement?.enabled && announcement.text
          ? { text: announcement.text, href: announcement.link || null }
          : null
      }
    />
  )
}
