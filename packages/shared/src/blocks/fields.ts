import type { Field } from 'payload'

/** Small field factories so block configs read like the source zod schemas. */

export const text = (name: string, label?: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: 'text', label, ...extra }) as Field

export const textarea = (name: string, label?: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: 'textarea', label, ...extra }) as Field

/**
 * An internal path (`/about/`), anchor (`/#what-we-do`), absolute URL, `mailto:` or `tel:` link.
 * Rejects `javascript:` and other unsafe schemes, matching `isSafeHref` in the source.
 */
export const href = (name: string, label?: string): Field => ({
  name,
  type: 'text',
  label,
  validate: (value: unknown) => {
    if (value === undefined || value === null || value === '') return true
    if (typeof value !== 'string') return 'Must be text'
    const trimmed = value.trim()
    if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true
    if (trimmed.startsWith('#')) return true
    return /^(https?:|mailto:|tel:)/i.test(trimmed) || 'Use a relative path, https:// URL, mailto: or tel: link'
  },
})

export const image = (name: string, label?: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: 'upload', relationTo: 'media', label, ...extra }) as Field

export const checkbox = (name: string, label: string, defaultValue?: boolean): Field => ({
  name,
  type: 'checkbox',
  label,
  defaultValue,
})

export const enableAnimation: Field = checkbox('enableAnimation', 'Enable animation', true)
