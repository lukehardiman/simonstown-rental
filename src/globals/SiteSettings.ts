import type { GlobalConfig } from 'payload'
import { revalidateSiteSettings } from '@/hooks/revalidate'
import { isLoggedIn } from '@/lib/access'

/**
 * Site-wide content: everything that appears on more than one page.
 *
 * Every text field has a defaultValue matching the wording the site launched
 * with. Payload returns the default for any field that has never been saved,
 * so the site renders correctly before anyone has opened this screen.
 *
 * Tabs are unnamed, so they only organise the admin screen — stored field
 * paths (contact.email, seo.defaultTitle, …) are unaffected.
 */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Site',
    description: 'Wording and details shared across the whole website.',
  },
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  hooks: {
    afterChange: [revalidateSiteSettings],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        // ── General ──────────────────────────────────────────────────────────
        {
          label: 'General',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              defaultValue: "Simon's Town Rental",
              admin: {
                description: 'Used in browser tab titles, the footer copyright line and emails.',
              },
            },
            {
              name: 'homepageHeroImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Homepage Hero Image',
              admin: {
                description:
                  'The large photo at the top of the home page. If empty, the first property’s hero image is used.',
              },
            },
          ],
        },

        // ── Contact ──────────────────────────────────────────────────────────
        {
          label: 'Contact',
          fields: [
            {
              name: 'contact',
              type: 'group',
              label: 'Contact Details',
              fields: [
                {
                  name: 'email',
                  type: 'email',
                  defaultValue: 'info@simonstownrental.com',
                  admin: {
                    description:
                      'Shown in the footer, on the Contact page and in emails to guests.',
                  },
                },
                {
                  name: 'phone',
                  type: 'text',
                  admin: {
                    description:
                      'Optional. Shown in the footer and on the Contact page when filled in.',
                  },
                },
                {
                  name: 'whatsapp',
                  type: 'text',
                  label: 'WhatsApp Number',
                  admin: {
                    description:
                      'International format, digits only — e.g. 27821234567. The WhatsApp links only appear when this is filled in.',
                  },
                },
                {
                  name: 'whatsappMessage',
                  type: 'textarea',
                  label: 'WhatsApp Opening Message',
                  defaultValue: "Hi, I'm interested in booking a stay with Simon's Town Rental.",
                  admin: {
                    description: 'Pre-filled in the guest’s WhatsApp when they tap the link.',
                  },
                },
                {
                  name: 'locationLines',
                  type: 'textarea',
                  label: 'Location (Contact page)',
                  defaultValue: 'Simon’s Town\nWestern Cape\nSouth Africa',
                  admin: { description: 'One line per row.' },
                },
                {
                  name: 'addressNote',
                  type: 'text',
                  label: 'Note under the location',
                  defaultValue: 'Full address provided on booking confirmation.',
                },
                {
                  name: 'responseTimeHeading',
                  type: 'text',
                  defaultValue: 'Typical response time',
                },
                {
                  name: 'responseTimeText',
                  type: 'textarea',
                  defaultValue:
                    'We aim to respond to all enquiries within 24 hours, often much sooner. For urgent availability questions, WhatsApp is the fastest way to reach us.',
                },
              ],
            },
            {
              name: 'social',
              type: 'group',
              label: 'Social Media',
              admin: {
                description: 'Full web addresses. Links appear in the footer when filled in.',
              },
              fields: [
                {
                  name: 'instagram',
                  type: 'text',
                  admin: { placeholder: 'https://www.instagram.com/…' },
                },
                {
                  name: 'facebook',
                  type: 'text',
                  admin: { placeholder: 'https://www.facebook.com/…' },
                },
              ],
            },
          ],
        },

        // ── Header & Footer ──────────────────────────────────────────────────
        {
          label: 'Header & Footer',
          fields: [
            {
              name: 'header',
              type: 'group',
              label: 'Header',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'logoLine1',
                      type: 'text',
                      label: 'Logo — first line',
                      defaultValue: 'Simon’s Town',
                    },
                    {
                      name: 'logoLine2',
                      type: 'text',
                      label: 'Logo — second line',
                      defaultValue: 'Rental',
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'propertiesLabelSingular',
                      type: 'text',
                      label: 'Menu label — one property',
                      defaultValue: 'The House',
                      admin: {
                        description:
                          'Used while only one property is published. Links straight to it.',
                      },
                    },
                    {
                      name: 'propertiesLabelPlural',
                      type: 'text',
                      label: 'Menu label — several properties',
                      defaultValue: 'The Houses',
                      admin: {
                        description:
                          'Used once two or more properties are published. Links to the list.',
                      },
                    },
                  ],
                },
                {
                  name: 'navItems',
                  type: 'array',
                  label: 'Other menu links',
                  labels: { singular: 'Menu link', plural: 'Menu links' },
                  admin: { description: 'Shown after the property link, in this order.' },
                  defaultValue: [
                    { label: 'Area Guide', url: '/area-guide' },
                    { label: 'Our Story', url: '/history' },
                    { label: 'Contact', url: '/contact' },
                  ],
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'label', type: 'text', required: true },
                        {
                          name: 'url',
                          type: 'text',
                          required: true,
                          label: 'Link',
                          admin: { description: 'e.g. /area-guide' },
                        },
                      ],
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'ctaLabel',
                      type: 'text',
                      label: 'Button label',
                      defaultValue: 'Book Now',
                    },
                    {
                      name: 'ctaUrl',
                      type: 'text',
                      label: 'Button link',
                      defaultValue: '/contact',
                    },
                  ],
                },
              ],
            },
            {
              name: 'footer',
              type: 'group',
              label: 'Footer',
              fields: [
                {
                  name: 'blurb',
                  type: 'textarea',
                  defaultValue:
                    'Boutique self-catering holiday accommodation in historic Simon’s Town, on South Africa’s Cape Peninsula.',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'exploreHeading',
                      type: 'text',
                      label: 'Links heading',
                      defaultValue: 'Explore',
                    },
                    {
                      name: 'contactHeading',
                      type: 'text',
                      label: 'Contact heading',
                      defaultValue: 'Get in Touch',
                    },
                  ],
                },
                {
                  name: 'navItems',
                  type: 'array',
                  label: 'Footer links',
                  labels: { singular: 'Footer link', plural: 'Footer links' },
                  admin: { description: 'Shown after the property link(s), in this order.' },
                  defaultValue: [
                    { label: 'Area Guide', url: '/area-guide' },
                    { label: 'Simon’s Town History', url: '/history' },
                    { label: 'The Hardiman Family', url: '/family' },
                    { label: 'Contact & Booking', url: '/contact' },
                  ],
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'label', type: 'text', required: true },
                        { name: 'url', type: 'text', required: true, label: 'Link' },
                      ],
                    },
                  ],
                },
                {
                  name: 'locationLine',
                  type: 'text',
                  label: 'Bottom-right line',
                  defaultValue: 'Simon’s Town, Western Cape, South Africa',
                },
              ],
            },
          ],
        },

        // ── Property pages ───────────────────────────────────────────────────
        {
          label: 'Property Pages',
          description:
            'Wording that is the same on every property page. Each property’s own details are edited under Content → Properties.',
          fields: [
            {
              name: 'propertyPage',
              type: 'group',
              label: 'Shared wording on property pages',
              fields: [
                {
                  name: 'heroEyebrow',
                  type: 'text',
                  label: 'Small line above the property name',
                  defaultValue: 'Simon’s Town, Cape Peninsula',
                },
                {
                  name: 'ratesNote',
                  type: 'textarea',
                  label: 'Note under the rates table',
                  defaultValue:
                    'Rates are in South African Rand (ZAR) and may vary by season. Contact us to confirm availability and pricing for your specific dates.',
                },
                {
                  name: 'ratesButtonLabel',
                  type: 'text',
                  label: 'Rates button label',
                  defaultValue: 'Check Availability',
                },
                {
                  name: 'addressNote',
                  type: 'text',
                  label: 'Note after the address',
                  defaultValue: 'full address shared on booking confirmation.',
                },
                {
                  name: 'enquireButtonLabel',
                  type: 'text',
                  label: 'Button in the sticky details bar',
                  defaultValue: 'Make an Enquiry',
                },
                {
                  type: 'collapsible',
                  label: 'Closing call-to-action',
                  fields: [
                    {
                      name: 'ctaEyebrow',
                      type: 'text',
                      label: 'Small line',
                      defaultValue: 'Ready to book?',
                    },
                    {
                      name: 'ctaHeading',
                      type: 'text',
                      label: 'Heading',
                      defaultValue: 'Enquire about {property}',
                      admin: {
                        description: 'Write {property} where the property name should appear.',
                      },
                    },
                    {
                      name: 'ctaText',
                      type: 'textarea',
                      label: 'Text',
                      defaultValue:
                        'Send us your dates and number of guests and we’ll confirm availability, answer any questions, and take it from there.',
                    },
                    {
                      name: 'ctaButtonLabel',
                      type: 'text',
                      label: 'Button label',
                      defaultValue: 'Send an Enquiry',
                    },
                  ],
                },
                {
                  type: 'collapsible',
                  label: 'Property list page',
                  admin: {
                    description:
                      'The page that lists all properties. Only reachable once two or more properties are published.',
                  },
                  fields: [
                    {
                      name: 'listEyebrow',
                      type: 'text',
                      label: 'Small line',
                      defaultValue: 'Simon’s Town, Cape Peninsula',
                    },
                    {
                      name: 'listHeading',
                      type: 'text',
                      label: 'Heading',
                      defaultValue: 'Our Houses',
                    },
                    {
                      name: 'listIntro',
                      type: 'textarea',
                      label: 'Introduction',
                      defaultValue:
                        'Family homes in the heart of Simon’s Town, each with its own character — and all with the Cape Peninsula on the doorstep.',
                    },
                    {
                      name: 'listButtonLabel',
                      type: 'text',
                      label: 'Card button label',
                      defaultValue: 'View this house',
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ── Area guide pages ─────────────────────────────────────────────────
        {
          label: 'Area Guide Pages',
          description:
            'Wording that is the same on every area guide entry’s own page. The entries themselves are edited under Content → Area Guide.',
          fields: [
            {
              name: 'areaGuidePage',
              type: 'group',
              label: 'Shared wording on area guide pages',
              fields: [
                {
                  name: 'tipHeading',
                  type: 'text',
                  label: 'Heading above the insider tip',
                  defaultValue: 'Insider tip',
                },
                {
                  type: 'collapsible',
                  label: '“Stay nearby” block (links to the house or houses)',
                  fields: [
                    {
                      name: 'stayEyebrow',
                      type: 'text',
                      label: 'Small line',
                      defaultValue: 'Stay nearby',
                    },
                    {
                      name: 'stayHeading',
                      type: 'text',
                      label: 'Heading',
                      defaultValue: 'Make Simon’s Town your base',
                    },
                    {
                      name: 'stayText',
                      type: 'textarea',
                      label: 'Text',
                      defaultValue:
                        'Everything in this guide is on the doorstep of our family home on Thomas Street — set up for stays of two weeks or longer.',
                    },
                    {
                      name: 'stayPrimaryLabel',
                      type: 'text',
                      label: 'First button',
                      admin: {
                        description: 'Leave blank for “View the House” / “View the Houses”.',
                      },
                    },
                    {
                      name: 'staySecondaryLabel',
                      type: 'text',
                      label: 'Second button',
                      defaultValue: 'Make an Enquiry',
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ── Enquiries ────────────────────────────────────────────────────────
        {
          label: 'Enquiries',
          description:
            'Messages guests see after sending the enquiry form, and the email they receive.',
          fields: [
            {
              name: 'enquiries',
              type: 'group',
              label: 'Enquiry form & confirmation email',
              fields: [
                {
                  name: 'successHeading',
                  type: 'text',
                  label: 'On-screen thank-you heading',
                  defaultValue: 'Thank you for your enquiry',
                },
                {
                  name: 'successText',
                  type: 'textarea',
                  label: 'On-screen thank-you text',
                  defaultValue: 'We’ll get back to you within 24 hours, usually much sooner.',
                },
                {
                  name: 'guestEmailSubject',
                  type: 'text',
                  label: 'Confirmation email — subject',
                  defaultValue: "Thank you for your enquiry — Simon's Town Rental",
                },
                {
                  name: 'guestEmailBody',
                  type: 'textarea',
                  label: 'Confirmation email — message',
                  defaultValue:
                    'We’ve received your message and will get back to you within 24 hours.\n\nIn the meantime, if you have any urgent questions you’re welcome to reach us at {email} or via WhatsApp — we’re usually pretty quick to respond.\n\nWe look forward to hearing more about your stay.',
                  admin: {
                    description:
                      'Follows “Dear [name], thank you for your enquiry about [property].” Leave a blank line between paragraphs. Write {email} where the contact email should appear.',
                    rows: 8,
                  },
                },
                {
                  name: 'guestEmailSignoff',
                  type: 'text',
                  label: 'Confirmation email — signed by',
                  defaultValue: 'The Hardiman Family',
                },
              ],
            },
          ],
        },

        // ── SEO ──────────────────────────────────────────────────────────────
        {
          label: 'Search & Sharing',
          description:
            'What Google and social media show for the home page, and for any page that has no title or description of its own.',
          fields: [
            {
              name: 'seo',
              type: 'group',
              label: 'Default SEO',
              fields: [
                {
                  name: 'defaultTitle',
                  type: 'text',
                  defaultValue: "Simon's Town Rental — Holiday Accommodation, Cape Peninsula",
                  admin: { description: 'Aim for 50–60 characters.' },
                },
                {
                  name: 'defaultDescription',
                  type: 'textarea',
                  defaultValue:
                    "Boutique self-catering holiday rental in historic Simon's Town, South Africa. Mountain views, harbour charm, and the Cape Peninsula on your doorstep.",
                  admin: { description: 'Aim for 120–155 characters.' },
                },
                {
                  name: 'ogImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Default Social Share Image',
                  admin: {
                    description:
                      'Shown when a page is shared on WhatsApp, Facebook, etc. Landscape works best.',
                  },
                },
              ],
            },
          ],
        },

        // ── Announcement ─────────────────────────────────────────────────────
        {
          label: 'Announcement',
          description:
            'A slim banner across the top of every page — for example “Now taking bookings for winter 2027”.',
          fields: [
            {
              name: 'announcement',
              type: 'group',
              label: 'Site Announcement Banner',
              fields: [
                {
                  name: 'enabled',
                  type: 'checkbox',
                  defaultValue: false,
                  label: 'Show the banner',
                },
                { name: 'text', type: 'text', admin: { description: 'Keep it short — one line.' } },
                {
                  name: 'link',
                  type: 'text',
                  admin: {
                    description: 'Optional. Where the banner goes when clicked, e.g. /contact',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
