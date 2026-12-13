import type { CollectionConfig } from 'payload'
import { formatSlug } from '@/lib/slug'
import { revalidateAreaGuide, revalidateAreaGuideDelete } from '@/hooks/revalidate'
import { isLoggedIn } from '@/lib/access'

export const AreaGuide: CollectionConfig = {
  slug: 'area-guide',
  labels: {
    singular: 'Area Guide Entry',
    plural: 'Area Guide',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'area', 'status'],
    group: 'Content',
    description:
      'Cards on the Area Guide page. Write a Full Article and the entry also gets its own page, which Google can find.',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  hooks: {
    afterChange: [revalidateAreaGuide],
    afterDelete: [revalidateAreaGuideDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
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
          'The web address of the entry’s own page: /area-guide/your-slug. Lower-case words joined by hyphens — tidied automatically when you save.',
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
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Where to Eat', value: 'dining' },
        { label: 'Things to Do', value: 'activities' },
        { label: 'Nature & Wildlife', value: 'nature' },
        { label: 'Beaches', value: 'beaches' },
        { label: 'History & Culture', value: 'history' },
        { label: 'Shopping & Markets', value: 'shopping' },
        { label: 'Day Trips', value: 'daytrips' },
        { label: 'Practical Info', value: 'practical' },
      ],
    },
    {
      name: 'area',
      type: 'select',
      admin: { description: 'For your own organisation — not shown on the website yet.' },
      options: [
        { label: 'Simon\'s Town', value: 'simons-town' },
        { label: 'Boulders Beach', value: 'boulders' },
        { label: 'Fish Hoek', value: 'fish-hoek' },
        { label: 'Kalk Bay', value: 'kalk-bay' },
        { label: 'Muizenberg', value: 'muizenberg' },
        { label: 'Cape Point', value: 'cape-point' },
        { label: 'Noordhoek', value: 'noordhoek' },
        { label: 'Constantia', value: 'constantia' },
        { label: 'Wider Cape Town', value: 'cape-town' },
      ],
    },
    {
      name: 'excerpt',
      type: 'textarea',
      maxLength: 200,
      label: 'Short Description',
      admin: { description: 'The text shown on the card.' },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'The photo shown on the card.' },
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Full Article',
      admin: {
        description:
          'Optional. Once there is text here, the entry gets its own page at /area-guide/your-slug and its card links to it. Aim for 400+ words of first-hand detail: how to get there, when to go, what it costs, what to avoid.',
      },
    },
    {
      name: 'insiderTip',
      type: 'textarea',
      label: 'Insider Tip',
      admin: {
        description: 'A personal recommendation from the Hardiman family — what locals know',
      },
    },
    {
      name: 'location',
      type: 'group',
      label: 'Practical details',
      admin: { description: 'Website and phone are shown on the entry’s own page when filled in.' },
      fields: [
        { name: 'website', type: 'text', admin: { placeholder: 'https://…' } },
        { name: 'phone', type: 'text' },
        {
          name: 'latitude',
          type: 'number',
          admin: { step: 0.000001, description: 'Optional. Helps Google place it on the map.' },
        },
        { name: 'longitude', type: 'number', admin: { step: 0.000001 } },
      ],
    },
  ],
}
