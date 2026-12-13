import type { FieldHook } from 'payload'

/**
 * Turn whatever was typed into a clean web address segment:
 * lower-case letters and numbers joined by single hyphens.
 *
 *   "Kommetjie -"   → "kommetjie"
 *   "Simon’s Town"  → "simons-town"
 *   "Café & Deli"   → "cafe-deli"
 */
export function toSlug(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’‘]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Whether a stored slug is already a clean web address segment. */
export function isCleanSlug(value: unknown): value is string {
  return typeof value === 'string' && value !== '' && toSlug(value) === value
}

/**
 * Field hook for every slug field: tidies the slug on save, so a stray
 * space, capital letter or trailing hyphen can never produce a page that
 * cannot be reached.
 */
export const formatSlug: FieldHook = ({ value }) =>
  typeof value === 'string' ? toSlug(value) : value
