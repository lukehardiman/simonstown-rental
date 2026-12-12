import type { CollectionConfig } from 'payload'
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
      'Cards on the Area Guide page. Each card shows the photo, category, title, short description and insider tip.',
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
      admin: { position: 'sidebar' },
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
          'Not shown on the website yet — area guide entries don’t have their own pages. Anything written here is kept for when they do.',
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
      admin: { description: 'Not shown on the website yet — kept for future detail pages.' },
      fields: [
        { name: 'latitude', type: 'number', admin: { step: 0.000001 } },
        { name: 'longitude', type: 'number', admin: { step: 0.000001 } },
        { name: 'website', type: 'text' },
        { name: 'phone', type: 'text' },
      ],
    },
  ],
}
