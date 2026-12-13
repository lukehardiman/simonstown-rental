import type { CollectionConfig } from 'payload'
import { formatSlug } from '@/lib/slug'
import { revalidatePage, revalidatePageDelete } from '@/hooks/revalidate'
import { isLoggedIn } from '@/lib/access'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Page',
    plural: 'Pages',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'status'],
    group: 'Content',
    description:
      'History, Family, Area Guide and Contact — plus any page you add. A new entry is published at its own web address as soon as its status is Published.',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  hooks: {
    afterChange: [revalidatePage],
    afterDelete: [revalidatePageDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'For your own reference in this list — not shown on the website.' },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      hooks: { beforeValidate: [formatSlug] },
      admin: {
        position: 'sidebar',
        description:
          'The web address: /your-slug. Lower-case words joined by hyphens — tidied automatically when you save. Please don’t change history, family, area-guide or contact — the website looks those four up by name.',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: { position: 'sidebar' },
    },
    // ── Top banner ──
    {
      name: 'hero',
      type: 'group',
      label: 'Top banner',
      fields: [
        { name: 'eyebrow', type: 'text', label: 'Small line above the heading' },
        {
          type: 'row',
          fields: [
            { name: 'heading', type: 'text', label: 'Heading' },
            {
              name: 'headingAccent',
              type: 'text',
              label: 'Heading — second line (coloured)',
              admin: { description: 'Optional.' },
            },
          ],
        },
        { name: 'intro', type: 'textarea', label: 'Introduction' },
      ],
    },
    // ── Main text ──
    {
      name: 'content',
      type: 'richText',
      label: 'Page Content',
      admin: {
        description: 'The main text of the page. Not used on the Area Guide or Contact pages.',
      },
    },
    // ── Closing strip ──
    {
      name: 'callout',
      type: 'group',
      label: 'Closing strip (link to another page)',
      admin: { description: 'The strip at the bottom of the page. Leave the text empty to hide it.' },
      fields: [
        { name: 'eyebrow', type: 'text', label: 'Small line' },
        { name: 'text', type: 'text' },
        {
          type: 'row',
          fields: [
            { name: 'buttonLabel', type: 'text' },
            { name: 'buttonUrl', type: 'text', label: 'Button link', admin: { description: 'e.g. /family' } },
          ],
        },
      ],
    },
    {
      name: 'excerpt',
      type: 'textarea',
      maxLength: 200,
      admin: {
        description: 'Short summary. Used as the Google description if the SEO description below is empty.',
      },
    },
    // Not rendered by any template yet — hidden so editors aren't offered
    // fields that do nothing. Data is preserved.
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Hero Image',
      admin: { hidden: true },
    },
    {
      name: 'template',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'History / Story', value: 'story' },
        { label: 'Contact', value: 'contact' },
        { label: 'Landing', value: 'landing' },
      ],
      admin: { position: 'sidebar', hidden: true },
    },
  ],
}
