import type { Page, Post } from '../../payload-types'

/** Shape produced by `linkGroup()` in `src/fields/link.ts`. */
export interface LinkValue {
  label?: string | null
  type?: 'reference' | 'custom' | null
  newTab?: boolean | null
  url?: string | null
  reference?:
    | { relationTo: 'pages'; value: number | Page }
    | { relationTo: 'posts'; value: number | Post }
    | null
}

/** Resolves a link group to an href. Page references use the page path with a trailing slash, like the source menus. */
export function resolveLinkHref(link: LinkValue | null | undefined): string | undefined {
  if (!link) return undefined
  if (link.type === 'custom') return link.url || undefined
  const ref = link.reference
  if (!ref || typeof ref.value !== 'object') return undefined
  if (ref.relationTo === 'posts') return `/blog/${ref.value.slug}`
  const path = ref.value.path
  return path === '/' ? '/' : `${path}/`
}
