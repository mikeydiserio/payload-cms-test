import type { Metadata } from 'next'
import {
  contentTypeSchema,
  SEARCH_DEFAULT_LIMIT,
  SEARCH_MAX_OFFSET,
  SEARCH_MAX_QUERY_LENGTH,
  type ContentType,
  type SearchResponse,
} from '@payload-cms/shared/lib/shared'
import { SearchPageView } from '@payload-cms/shared/components/site/SearchPageView'
import { searchSite } from '@payload-cms/shared/lib/payload/search'
import { loadSiteLayout } from '@payload-cms/shared/lib/payload/site'

export const dynamic = 'force-dynamic'

interface SearchPageSearchParams {
  q?: string | string[]
  type?: string | string[]
  page?: string | string[]
}

interface SearchPageProps {
  searchParams: Promise<SearchPageSearchParams>
}

const MAX_PAGE = Math.floor(SEARCH_MAX_OFFSET / SEARCH_DEFAULT_LIMIT) + 1

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? ''
  return value ?? ''
}

function parseSearchParams(sp: SearchPageSearchParams): { query: string; activeType?: ContentType; page: number } {
  const query = firstParam(sp.q).trim().slice(0, SEARCH_MAX_QUERY_LENGTH)
  const rawType = firstParam(sp.type).trim()
  const parsedType = rawType ? contentTypeSchema.safeParse(rawType) : null
  const activeType = parsedType?.success ? parsedType.data : undefined
  const rawPage = firstParam(sp.page).trim()
  const numericPage = /^[1-9][0-9]*$/.test(rawPage) ? Number.parseInt(rawPage, 10) : 1
  const page = Number.isSafeInteger(numericPage) && numericPage >= 1 ? Math.min(numericPage, MAX_PAGE) : 1
  return { query, activeType, page }
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const [{ query }, site] = await Promise.all([searchParams.then(parseSearchParams), loadSiteLayout()])
  const rawTitle = query ? `Search: ${query}` : 'Search'
  const template = site.seoDefaults.titleTemplate?.trim()
  const formattedTitle = template && template.includes('%s') ? template.replaceAll('%s', () => rawTitle) : rawTitle
  return {
    title: template && template.includes('%s') ? { absolute: formattedTitle } : rawTitle,
    description: query ? `Search results for "${query}".` : 'Search published pages and blog posts.',
    robots: { index: false, follow: true },
  }
}

async function fetchSearchResults(params: {
  query: string
  activeType?: ContentType
  page: number
}): Promise<{ response: SearchResponse | null; error: string | null }> {
  if (!params.query) return { response: null, error: null }
  try {
    const response = await searchSite({
      query: params.query,
      type: params.activeType,
      limit: SEARCH_DEFAULT_LIMIT,
      offset: (params.page - 1) * SEARCH_DEFAULT_LIMIT,
    })
    return { response, error: null }
  } catch {
    return { response: null, error: 'Search is temporarily unavailable. Please try again shortly.' }
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const parsedParams = parseSearchParams(await searchParams)
  const [site, searchOutcome] = await Promise.all([loadSiteLayout(), fetchSearchResults(parsedParams)])
  return (
    <SearchPageView
      site={site}
      query={parsedParams.query}
      activeType={parsedParams.activeType}
      response={searchOutcome.response}
      error={searchOutcome.error}
    />
  )
}
