import { getProperties, getSiteSettings } from '@/lib/payload'

export type NavLink = { label: string; href: string }

/**
 * Site navigation, derived from Site Settings and the published properties.
 *
 * One property  → the menu links straight to it ("The House").
 * Two or more   → the menu links to the property list ("The Houses").
 * So publishing a second property updates every menu, button and footer link
 * without a code change.
 */
export async function getNavigation() {
  const [settings, properties] = await Promise.all([getSiteSettings(), getProperties()])
  const multiple = properties.length > 1

  const propertiesLink: NavLink | null =
    properties.length === 0
      ? null
      : multiple
        ? { label: settings.header?.propertiesLabelPlural || 'The Houses', href: '/property' }
        : {
            label: settings.header?.propertiesLabelSingular || 'The House',
            href: `/property/${properties[0].slug}`,
          }

  const toLinks = (items?: { label: string; url: string }[] | null): NavLink[] =>
    (items ?? []).filter((i) => i.label && i.url).map((i) => ({ label: i.label, href: i.url }))

  return {
    settings,
    properties,
    multiple,
    /** Where "see the house(s)" buttons point. */
    propertiesHref: propertiesLink?.href ?? '/contact',
    /** Default label for those buttons when the editor has not set one. */
    viewPropertiesLabel: multiple ? 'View the Houses' : 'View the House',
    headerLinks: [
      ...(propertiesLink ? [propertiesLink] : []),
      ...toLinks(settings.header?.navItems),
    ],
    footerLinks: [
      // The footer has room to name each house individually.
      ...(multiple
        ? properties.map((p) => ({ label: p.title, href: `/property/${p.slug}` }))
        : propertiesLink
          ? [propertiesLink]
          : []),
      ...toLinks(settings.footer?.navItems),
    ],
  }
}
