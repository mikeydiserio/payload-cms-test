import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook, PayloadRequest } from 'payload'

/**
 * Next.js cache revalidation for published content.
 *
 * Seed scripts and other code running outside a Next.js request pass
 * `context: { disableRevalidate: true }` because `revalidatePath` throws there.
 */

const skip = (req: PayloadRequest, context: Record<string, unknown>) => Boolean(context.disableRevalidate)

function safeRevalidate(req: PayloadRequest, path: string, type?: 'layout' | 'page') {
  try {
    revalidatePath(path, type)
  } catch (error) {
    req.payload.logger.warn({ msg: `Skipped revalidation of ${path}`, err: error })
  }
}

interface PathDoc {
  id: number | string
  path?: string | null
  _status?: string | null
}

interface SlugDoc {
  id: number | string
  slug?: string | null
  _status?: string | null
}

export const revalidatePage: CollectionAfterChangeHook<PathDoc> = ({ doc, previousDoc, req, context }) => {
  if (skip(req, context)) return doc
  if (doc._status === 'published' && doc.path) safeRevalidate(req, doc.path)
  if (previousDoc?._status === 'published' && previousDoc.path && previousDoc.path !== doc.path) {
    safeRevalidate(req, previousDoc.path)
  }
  safeRevalidate(req, '/sitemap.xml')
  return doc
}

export const revalidatePageDelete: CollectionAfterDeleteHook<PathDoc> = ({ doc, req, context }) => {
  if (!skip(req, context) && doc?.path) safeRevalidate(req, doc.path)
  return doc
}

export const revalidatePost: CollectionAfterChangeHook<SlugDoc> = ({ doc, previousDoc, req, context }) => {
  if (skip(req, context)) return doc
  if (doc._status === 'published' || previousDoc?._status === 'published') {
    if (doc.slug) safeRevalidate(req, `/blog/${doc.slug}`)
    if (previousDoc?.slug && previousDoc.slug !== doc.slug) safeRevalidate(req, `/blog/${previousDoc.slug}`)
    safeRevalidate(req, '/blog')
    safeRevalidate(req, '/sitemap.xml')
  }
  return doc
}

export const revalidatePostDelete: CollectionAfterDeleteHook<SlugDoc> = ({ doc, req, context }) => {
  if (!skip(req, context)) {
    if (doc?.slug) safeRevalidate(req, `/blog/${doc.slug}`)
    safeRevalidate(req, '/blog')
  }
  return doc
}

/** Header, footer and site settings appear on every page. */
export const revalidateSite: GlobalAfterChangeHook = ({ doc, req, context }) => {
  if (!skip(req, context)) safeRevalidate(req, '/', 'layout')
  return doc
}

/** Redirects, forms and media can appear anywhere. */
export const revalidateSiteAfterChange: CollectionAfterChangeHook = ({ doc, req, context }) => {
  if (!skip(req, context)) safeRevalidate(req, '/', 'layout')
  return doc
}
