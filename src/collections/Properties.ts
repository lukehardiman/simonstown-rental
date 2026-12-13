import type { CollectionConfig } from 'payload'
import { formatSlug } from '@/lib/slug'
import { revalidateProperty, revalidatePropertyDelete } from '@/hooks/revalidate'
import { isLoggedIn } from '@/lib/access'

export const Properties: CollectionConfig = {
  slug: 'properties',
  labels: {
    singular: 'Property',
    plural: 'Properties',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'sortOrder', 'updatedAt'],
    group: 'Content',
    description:
      'One entry per house. A property appears on the website once its status is Published.',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  hooks: {
    afterChange: [revalidateProperty],
    afterDelete: [revalidatePropertyDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Property Name',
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
          'The web address: /property/your-slug. Lower-case words joined by hyphens — tidied automatically when you save. Changing it later breaks existing links.',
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
      admin: {
        position: 'sidebar',
        description: 'Draft = hidden from the public website. Published = live.',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      label: 'Display order',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first in menus, on the home page and in the property list.',
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      label: 'Short Description',
      maxLength: 200,
      admin: {
        description: 'Shown under the property name at the top of its page, on cards, and in Google results.',
      },
    },
    // ── Hero ──
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Hero Image',
      admin: {
        description: 'The large photo at the top of the property page. Required before publishing.',
      },
      // Drafts may be saved without photography (e.g. a property that is still
      // being prepared); publishing is blocked until a hero image is set.
      validate: (value: unknown, { siblingData }: { siblingData?: { status?: string } }) =>
        siblingData?.status === 'published' && !value
          ? 'Add a hero image before publishing this property.'
          : true,
    },
    // ── Home page highlight ──
    {
      name: 'highlight',
      type: 'group',
      label: 'Home page highlight',
      admin: {
        description:
          'How this property is introduced on the home page, beside its first three gallery photos.',
      },
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Small line above the heading',
          admin: { description: 'Leave blank to use “The House” (one property) or the property name (several).' },
        },
        {
          name: 'heading',
          type: 'textarea',
          label: 'Heading',
          admin: { description: 'Press Enter for a line break. Leave blank to use the property name.', rows: 2 },
        },
        {
          name: 'body',
          type: 'textarea',
          label: 'Text',
          admin: {
            description: 'Leave a blank line between paragraphs. Leave empty to use the short description.',
            rows: 6,
          },
        },
      ],
    },
    // ── Gallery ──
    {
      name: 'gallery',
      type: 'array',
      label: 'Photo Gallery',
      admin: {
        description:
          'Drag to reorder. The first three photos are also used on the home page.',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'property-images',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
        {
          name: 'room',
          type: 'select',
          admin: { description: 'For your own organisation — not shown on the website yet.' },
          options: [
            { label: 'Exterior', value: 'exterior' },
            { label: 'Living Area', value: 'living' },
            { label: 'Kitchen', value: 'kitchen' },
            { label: 'Bedroom', value: 'bedroom' },
            { label: 'Bathroom', value: 'bathroom' },
            { label: 'Garden / Outdoor', value: 'outdoor' },
            { label: 'View', value: 'view' },
          ],
        },
      ],
    },
    // ── Details ──
    {
      name: 'details',
      type: 'group',
      label: 'Property Details',
      fields: [
        {
          name: 'sleeps',
          type: 'number',
          required: true,
          min: 1,
          max: 20,
        },
        {
          name: 'bedrooms',
          type: 'number',
          required: true,
          min: 1,
        },
        {
          name: 'bathrooms',
          type: 'number',
          required: true,
          min: 1,
        },
        {
          name: 'propertyType',
          type: 'select',
          options: [
            { label: 'House', value: 'house' },
            { label: 'Cottage', value: 'cottage' },
            { label: 'Apartment', value: 'apartment' },
          ],
        },
      ],
    },
    // ── Amenities ──
    {
      name: 'amenities',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Wi-Fi', value: 'wifi' },
        { label: 'Air Conditioning', value: 'aircon' },
        { label: 'Fireplace', value: 'fireplace' },
        { label: 'Braai / BBQ', value: 'braai' },
        { label: 'Garden', value: 'garden' },
        { label: 'Mountain Views', value: 'mountain-views' },
        { label: 'Harbour Views', value: 'harbour-views' },
        { label: 'Parking', value: 'parking' },
        { label: 'Washing Machine', value: 'washing-machine' },
        { label: 'Dishwasher', value: 'dishwasher' },
        { label: 'Swimming Pool', value: 'pool' },
        { label: 'Pet Friendly', value: 'pet-friendly' },
        { label: 'Child Friendly', value: 'child-friendly' },
        { label: 'Self-Catering Kitchen', value: 'self-catering' },
        { label: 'Beach Towels', value: 'beach-towels' },
        { label: 'DStv / Streaming', value: 'tv' },
        { label: 'Alarm System', value: 'alarm' },
        { label: 'Load-shedding Backup', value: 'loadshedding' },
      ],
    },
    // ── Description (Rich Text) ──
    {
      name: 'description',
      type: 'richText',
      label: 'Full Description',
      admin: { description: 'Appears as “About this property” on the property page.' },
    },
    // ── Location ──
    {
      name: 'location',
      type: 'group',
      label: 'Location',
      fields: [
        {
          name: 'address',
          type: 'textarea',
          label: 'Street Address',
          admin: { description: 'Shown at the bottom of the Location section.' },
        },
        {
          name: 'latitude',
          type: 'number',
          admin: { step: 0.000001, description: 'Optional. Helps Google place the property on the map.' },
        },
        {
          name: 'longitude',
          type: 'number',
          admin: { step: 0.000001 },
        },
        {
          name: 'postalCode',
          type: 'text',
          label: 'Postal Code',
          defaultValue: '7975',
          admin: { description: 'Used in the information Google reads about the property.' },
        },
        {
          name: 'distanceToBeach',
          type: 'text',
          label: 'Distance to Boulders Beach',
          admin: {
            description: 'e.g. "15-minute walk"',
          },
        },
        {
          name: 'distanceToTown',
          type: 'text',
          label: 'Distance to Town Centre',
        },
        {
          name: 'area',
          type: 'text',
          label: 'Area',
          defaultValue: "Simon's Town, Western Cape",
        },
        {
          name: 'nearestAirport',
          type: 'text',
          label: 'Nearest Airport',
          defaultValue: '~50 min from Cape Town International',
        },
      ],
    },
    // ── Pricing ──
    {
      name: 'pricing',
      type: 'group',
      label: 'Pricing & Availability',
      fields: [
        {
          name: 'nightlyRate',
          type: 'number',
          label: 'Nightly Rate (ZAR)',
          admin: {
            description: 'The Rates section appears on the property page once at least one rate is filled in.',
          },
        },
        {
          name: 'weeklyRate',
          type: 'number',
          label: 'Weekly Rate (ZAR)',
        },
        {
          name: 'monthlyRate',
          type: 'number',
          label: 'Monthly Rate (ZAR)',
        },
        {
          name: 'minimumStay',
          type: 'number',
          label: 'Minimum Stay (nights)',
          defaultValue: 3,
        },
        {
          name: 'pricingNote',
          type: 'textarea',
          label: 'Pricing Notes',
          admin: {
            description: 'Seasonal variations, long-stay discounts, etc. Shown under the rates table.',
          },
        },
      ],
    },
    // ── Structured Data for SEO ──
    {
      name: 'structuredData',
      type: 'group',
      label: 'Structured Data (Auto-generated)',
      admin: {
        description: 'Used for Google rich results — populated automatically',
        condition: () => false, // Hidden from admin, computed at build
      },
      fields: [
        {
          name: 'jsonLd',
          type: 'json',
        },
      ],
    },
  ],
}
