import type { Endpoint } from 'payload'
import type { Location } from '../payload-types'
import {
  directoryFeedQuerySchema,
  isSafeHref,
  type DirectoryFeedItem,
  type DirectoryFeedResponse,
} from '../lib/shared/index'

/**
 * `GET /api/locations/feed` — the Directory Feed block's data source.
 *
 * Port of nobs-cms `createDirectoryExtension` (`/api/v1/extensions/directory/items`):
 * same query parameters, same filtering and the same `DirectoryFeedResponse`, but the
 * items come from the Locations collection instead of a hard-coded array.
 */

const MAX_LOCATIONS = 500

function toItem(doc: Location): DirectoryFeedItem {
  const url = doc.url && isSafeHref(doc.url) ? doc.url.trim() : undefined
  const tags = (doc.tags ?? []).map(({ tag }) => tag).filter(Boolean)
  const meta = Object.fromEntries((doc.meta ?? []).map(({ label, value }) => [label, value]))
  return {
    id: String(doc.id),
    title: doc.title,
    ...(doc.subtitle ? { subtitle: doc.subtitle } : {}),
    ...(doc.category ? { category: doc.category } : {}),
    ...(doc.location ? { location: doc.location } : {}),
    ...(doc.state ? { state: doc.state } : {}),
    ...(doc.postcode ? { postcode: doc.postcode } : {}),
    ...(doc.summary ? { summary: doc.summary } : {}),
    ...(url ? { url } : {}),
    ...(doc.phone ? { phone: doc.phone } : {}),
    ...(doc.email ? { email: doc.email } : {}),
    ...(doc.badge ? { badge: doc.badge } : {}),
    ...(tags.length > 0 ? { tags } : {}),
    ...(Object.keys(meta).length > 0 ? { meta } : {}),
  }
}

function matchesText(item: DirectoryFeedItem, needle: string): boolean {
  return [
    item.title,
    item.subtitle ?? '',
    item.category ?? '',
    item.location ?? '',
    item.state ?? '',
    item.postcode ?? '',
    item.summary ?? '',
    item.badge ?? '',
    ...(item.tags ?? []),
    ...Object.values(item.meta ?? {}),
  ].some((part) => part.toLowerCase().includes(needle))
}

function facets(items: DirectoryFeedItem[], select: (item: DirectoryFeedItem) => string | undefined): string[] {
  const seen = new Map<string, string>()
  for (const item of items) {
    const raw = select(item)?.trim()
    if (raw && !seen.has(raw.toLowerCase())) seen.set(raw.toLowerCase(), raw)
  }
  return [...seen.values()].sort((a, b) => a.localeCompare(b))
}

export const locationsFeedEndpoint: Endpoint = {
  path: '/feed',
  method: 'get',
  handler: async (req) => {
    const params = req.searchParams
    const parsed = directoryFeedQuerySchema.safeParse({
      q: params.get('q') || undefined,
      category: params.get('category') || undefined,
      location: params.get('location') || undefined,
      state: params.get('state') || undefined,
      limit: params.get('limit') || undefined,
      offset: params.get('offset') || undefined,
    })
    if (!parsed.success) {
      return Response.json({ error: 'Invalid directory query parameters', details: parsed.error.flatten() }, { status: 400 })
    }
    const query = parsed.data

    // Respect the collection's read access (public) rather than bypassing it.
    const { docs } = await req.payload.find({
      collection: 'locations',
      depth: 0,
      limit: MAX_LOCATIONS,
      sort: ['sortOrder', 'title'],
      overrideAccess: false,
      req,
    })

    const all = docs.map(toItem)
    const lower = (value?: string) => value?.toLowerCase() ?? ''
    const q = lower(query.q)
    const filtered = all.filter((item) => {
      if (query.category && lower(item.category) !== lower(query.category)) return false
      if (query.location && lower(item.location) !== lower(query.location)) return false
      if (query.state && lower(item.state) !== lower(query.state)) return false
      return !q || matchesText(item, q)
    })

    const body: DirectoryFeedResponse = {
      items: filtered.slice(query.offset, query.offset + query.limit),
      total: filtered.length,
      categories: facets(all, (item) => item.category),
      locations: facets(all, (item) => item.location),
      source: 'locations',
    }
    return Response.json(body, { headers: { 'Cache-Control': 'public, max-age=30, stale-while-revalidate=60' } })
  },
}
