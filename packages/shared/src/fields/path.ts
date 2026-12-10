import type { Field } from 'payload'

/** `/about/about-us/` → `/about/about-us`; `` → `/`. Matches the source route normalisation. */
export function normalizePath(value: string): string {
  const trimmed = value.trim()
  if (!trimmed || trimmed === '/') return '/'
  const withSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return withSlash.replace(/\/+$/, '').replace(/\/{2,}/g, '/') || '/'
}

/**
 * The public URL of a page. The source CMS stores an explicit `routePath` per page
 * (e.g. `/about/about-us`) whose parent segments are not always real pages, so an
 * explicit path is kept here rather than deriving it from a parent tree.
 */
export const pathField: Field = {
  name: 'path',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  label: 'URL path',
  admin: {
    position: 'sidebar',
    description: 'Public URL, e.g. /about/about-us. Use / for the homepage.',
  },
  hooks: {
    beforeValidate: [({ value }) => (typeof value === 'string' ? normalizePath(value) : value)],
  },
  validate: (value: unknown) =>
    (typeof value === 'string' && /^\/[a-z0-9\-/_]*$/i.test(value)) ||
    'Use lowercase letters, numbers, hyphens and slashes, starting with /',
}
