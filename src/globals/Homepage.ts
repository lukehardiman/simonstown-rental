import type { GlobalConfig } from 'payload'
import { revalidateHomepage } from '@/hooks/revalidate'
import { isLoggedIn } from '@/lib/access'

/**
 * Home page content, one group per section, in the order they appear.
 *
 * defaultValues hold the launch wording, so the page renders unchanged until
 * someone edits a field. An emptied field removes that element from the page.
 */
export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Home Page',
  admin: {
    group: 'Content',
    description: 'Every section of the home page, top to bottom.',
  },
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  hooks: {
    afterChange: [revalidateHomepage],
  },
  fields: [
    // ── 1. Hero ──────────────────────────────────────────────────────────────
    {
      name: 'hero',
      type: 'group',
      label: '1. Hero (top of page)',
      admin: {
        description: 'The photo itself is set under Site Settings → General → Homepage Hero Image.',
      },
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Small line above the heading',
          defaultValue: 'Simon’s Town, Cape Peninsula',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'heading',
              type: 'text',
              label: 'Heading — first line',
              defaultValue: 'Your home on the',
            },
            {
              name: 'headingAccent',
              type: 'text',
              label: 'Heading — second line (coloured)',
              defaultValue: 'Cape Peninsula',
            },
          ],
        },
        {
          name: 'intro',
          type: 'textarea',
          label: 'Introduction',
          defaultValue:
            'A carefully curated holiday home in one of South Africa’s most historic coastal towns. Mountain views, harbour walks, and the wild beauty of Cape Point — all on your doorstep.',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'primaryCtaLabel',
              type: 'text',
              label: 'First button',
              admin: {
                description:
                  'Leave blank for “View the House” (changes to “View the Houses” automatically when a second property is published).',
              },
            },
            {
              name: 'secondaryCtaLabel',
              type: 'text',
              label: 'Second button',
              defaultValue: 'Make an Enquiry',
            },
          ],
        },
      ],
    },

    // ── 2. Welcome ───────────────────────────────────────────────────────────
    {
      name: 'welcome',
      type: 'group',
      label: '2. Welcome',
      fields: [
        { name: 'eyebrow', type: 'text', label: 'Small line', defaultValue: 'Welcome' },
        { name: 'heading', type: 'text', defaultValue: 'Where the mountain meets the sea' },
        {
          name: 'body',
          type: 'textarea',
          label: 'Text',
          defaultValue:
            'Nestled between the slopes of the Cape Peninsula mountains and the calm waters of False Bay, Simon’s Town offers a rare combination of natural beauty, naval heritage, and authentic South African warmth. Our family home has been part of this community for generations.',
        },
      ],
    },

    // ── 3. Properties ────────────────────────────────────────────────────────
    {
      name: 'properties',
      type: 'group',
      label: '3. The house(s)',
      admin: {
        description:
          'Photos, heading and text for each house come from the property itself (Content → Properties → Home page highlight). Every published property is shown here.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              label: 'Small line (several properties only)',
              defaultValue: 'Stay with us',
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading (several properties only)',
              defaultValue: 'Our houses on Thomas Street',
            },
          ],
        },
        {
          name: 'buttonLabel',
          type: 'text',
          label: 'Button under each house',
          defaultValue: 'Full Property Details',
        },
      ],
    },

    // ── 4. Area ──────────────────────────────────────────────────────────────
    {
      name: 'area',
      type: 'group',
      label: '4. The Peninsula (area guide teaser)',
      fields: [
        { name: 'eyebrow', type: 'text', label: 'Small line', defaultValue: 'The Peninsula' },
        { name: 'heading', type: 'text', defaultValue: 'More than a place to stay' },
        {
          name: 'body',
          type: 'textarea',
          label: 'Text',
          defaultValue:
            'From Boulders Beach to Cape Point, the South Peninsula is one of the world’s great stretches of coastline.',
        },
        {
          name: 'featured',
          type: 'relationship',
          relationTo: 'area-guide',
          hasMany: true,
          maxRows: 3,
          label: 'Featured area guide entries',
          admin: {
            description:
              'Choose up to three, in the order to show them. Leave empty to show the first three alphabetically.',
          },
        },
        { name: 'buttonLabel', type: 'text', defaultValue: 'Explore the Area Guide' },
      ],
    },

    // ── 5. Story ─────────────────────────────────────────────────────────────
    {
      name: 'story',
      type: 'group',
      label: '5. Our Story (dark band)',
      fields: [
        { name: 'eyebrow', type: 'text', label: 'Small line', defaultValue: 'Our Story' },
        { name: 'heading', type: 'text', defaultValue: 'Rooted in the Deep South' },
        {
          name: 'body',
          type: 'textarea',
          label: 'Text',
          defaultValue:
            'The Hardiman family connection to Simon’s Town stretches back generations. This isn’t a corporate rental — it’s our family home, and we share it with the same pride and care we’d offer any guest.',
        },
        {
          type: 'row',
          fields: [
            { name: 'buttonLabel', type: 'text', defaultValue: 'Read the Family Story' },
            { name: 'buttonUrl', type: 'text', label: 'Button link', defaultValue: '/family' },
          ],
        },
      ],
    },

    // ── 6. Closing call-to-action ────────────────────────────────────────────
    {
      name: 'cta',
      type: 'group',
      label: '6. Closing call-to-action (blue band)',
      fields: [
        { name: 'heading', type: 'text', defaultValue: 'Ready to plan your stay?' },
        {
          name: 'body',
          type: 'textarea',
          label: 'Text',
          defaultValue:
            'Whether it’s a week by the sea, a month of remote work, or a full southern hemisphere summer — we’d love to host you.',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'primaryLabel',
              type: 'text',
              label: 'First button',
              defaultValue: 'Make an Enquiry',
            },
            {
              name: 'secondaryLabel',
              type: 'text',
              label: 'Second button',
              admin: { description: 'Leave blank for “View the House” / “View the Houses”.' },
            },
          ],
        },
      ],
    },
  ],
}
