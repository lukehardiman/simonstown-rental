import type { AreaGuide } from '@/payload-types'

/**
 * Display labels for fixed option lists.
 *
 * These lists (area guide categories, amenities) are defined as select
 * options in the collections, so adding or renaming an option is a code
 * change in both places: the collection and here.
 */

export const CATEGORY_LABELS: Record<AreaGuide['category'], string> = {
  dining: 'Where to Eat',
  activities: 'Things to Do',
  nature: 'Nature & Wildlife',
  beaches: 'Beaches',
  history: 'History & Culture',
  shopping: 'Shopping & Markets',
  daytrips: 'Day Trips',
  practical: 'Practical Info',
}

export const AMENITY_LABELS: Record<string, string> = {
  wifi: 'Wi-Fi',
  aircon: 'Air Conditioning',
  fireplace: 'Fireplace',
  braai: 'Braai / BBQ',
  garden: 'Garden',
  'mountain-views': 'Mountain Views',
  'harbour-views': 'Harbour Views',
  parking: 'Secure Parking',
  'washing-machine': 'Washing Machine',
  dishwasher: 'Dishwasher',
  pool: 'Swimming Pool',
  'pet-friendly': 'Pet Friendly',
  'child-friendly': 'Child Friendly',
  'self-catering': 'Full Kitchen',
  'beach-towels': 'Beach Towels',
  tv: 'DStv / Streaming',
  alarm: 'Alarm System',
  loadshedding: 'Load-shedding Backup',
}
