import { z } from 'zod';
import { contentTypeSchema, type ContentType } from './content';

function emptyToUndefined(value: unknown): unknown {
  if (value === undefined || value === null) return undefined;
  if (typeof value === 'string' && value.trim() === '') return undefined;
  return value;
}

export const SEARCH_DEFAULT_LIMIT = 10;
export const SEARCH_MAX_LIMIT = 50;
export const SEARCH_MAX_OFFSET = 10_000;
export const SEARCH_MAX_QUERY_LENGTH = 200;

export const searchQuerySchema = z.object({
  q: z.preprocess(
    (value) => (typeof value === 'string' ? value.replaceAll('\u0000', '') : value),
    z
      .string()
      .trim()
      .min(1, 'Search query must not be empty')
      .max(SEARCH_MAX_QUERY_LENGTH, `Search query must be at most ${SEARCH_MAX_QUERY_LENGTH} characters`)
  ),
  type: z.preprocess(emptyToUndefined, contentTypeSchema.optional()),
  limit: z.preprocess(
    emptyToUndefined,
    z.coerce.number().int().min(1).max(SEARCH_MAX_LIMIT).default(SEARCH_DEFAULT_LIMIT)
  ),
  offset: z.preprocess(
    emptyToUndefined,
    z.coerce.number().int().min(0).max(SEARCH_MAX_OFFSET).default(0)
  ),
});

export interface SearchQuery {
  q: string;
  type?: ContentType;
  limit: number;
  offset: number;
}

export const searchSnippetSegmentSchema = z.object({
  text: z.string(),
  highlighted: z.boolean(),
});

export interface SearchSnippetSegment {
  text: string;
  highlighted: boolean;
}

export const searchResultItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  routePath: z.string(),
  type: contentTypeSchema,
  excerpt: z.string().nullable(),
  snippet: z.array(searchSnippetSegmentSchema),
  publishedAt: z.string().nullable(),
  featuredImageUrl: z.string().nullable(),
  rank: z.number(),
});

export interface SearchResultItem {
  id: string;
  title: string;
  slug: string;
  routePath: string;
  type: ContentType;
  excerpt: string | null;
  snippet: SearchSnippetSegment[];
  publishedAt: string | null;
  featuredImageUrl: string | null;
  rank: number;
}

export const searchPaginationSchema = z.object({
  limit: z.number().int().min(1),
  offset: z.number().int().min(0),
  total: z.number().int().min(0),
});

export interface SearchPagination {
  limit: number;
  offset: number;
  total: number;
}

export const searchResponseSchema = z.object({
  query: z.string(),
  results: z.array(searchResultItemSchema),
  pagination: searchPaginationSchema,
});

export interface SearchResponse {
  query: string;
  results: SearchResultItem[];
  pagination: SearchPagination;
}
