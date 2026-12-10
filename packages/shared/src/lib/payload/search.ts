import type { Where } from 'payload'
import type { ContentType, SearchResponse, SearchSnippetSegment } from '../shared/index'
import { getPayloadClient } from './client'

/**
 * Site search over the search plugin's `search` collection. Returns the source's
 * `SearchResponse` so the ported SearchPageView renders unchanged. The source used
 * Postgres full-text ranking; this uses a `like` match on title and excerpt and keeps
 * the plugin's priority as the rank (DECISIONS.md D24).
 */

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export function buildSnippet(text: string, query: string): SearchSnippetSegment[] {
  if (!text) return []
  const terms = query.split(/\s+/).filter(Boolean).map(escapeRegExp)
  if (terms.length === 0) return [{ text, highlighted: false }]
  const pattern = new RegExp(`(${terms.join('|')})`, 'gi')
  const lower = new Set(terms.map((term) => term.replace(/\\/g, '').toLowerCase()))
  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({ text: part, highlighted: lower.has(part.toLowerCase()) }))
}

export async function searchSite(params: {
  query: string
  type?: ContentType
  limit: number
  offset: number
}): Promise<SearchResponse> {
  const payload = await getPayloadClient()
  const terms: Where[] = [{ title: { like: params.query } }, { excerpt: { like: params.query } }]
  const where: Where = {
    and: [
      { or: terms },
      ...(params.type === 'POST'
        ? [{ 'doc.relationTo': { equals: 'posts' } }]
        : params.type === 'PAGE'
          ? [{ 'doc.relationTo': { equals: 'pages' } }]
          : params.type === 'CUSTOM'
            ? [{ id: { equals: -1 } }]
            : []),
    ],
  }

  const page = Math.floor(params.offset / params.limit) + 1
  const result = await payload.find({
    collection: 'search',
    where,
    sort: ['-priority', 'title'],
    limit: params.limit,
    page,
    depth: 0,
  })

  return {
    query: params.query,
    results: result.docs.map((doc) => {
      const routePath = doc.path || '/'
      const isPost = doc.doc.relationTo === 'posts'
      return {
        id: String(doc.id),
        title: doc.title || routePath,
        slug: routePath.split('/').filter(Boolean).at(-1) ?? '',
        routePath,
        type: isPost ? 'POST' : 'PAGE',
        excerpt: doc.excerpt ?? null,
        snippet: buildSnippet(doc.excerpt ?? '', params.query),
        publishedAt: null,
        featuredImageUrl: null,
        rank: doc.priority ?? 0,
      }
    }),
    pagination: { limit: params.limit, offset: params.offset, total: result.totalDocs },
  }
}
