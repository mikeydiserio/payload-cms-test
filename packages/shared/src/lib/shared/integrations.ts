import { z } from 'zod';
import { safeOptionalHrefSchema } from './url';

export const EXTENSION_ID_REGEX = /^[a-z0-9][a-z0-9-]{1,48}$/;
// Payload port: also accepts collection endpoints such as `/api/locations/feed` (DECISIONS.md D22).
export const SAFE_EXTENSION_ENDPOINT_REGEX = /^\/api\/(?:v1\/extensions\/)?[a-z0-9][a-z0-9/_-]*$/;

/**
 * Validates that an extension endpoint path is a safe relative path under `/api/`.
 * Rejects protocol/host URLs, path traversal (`..`), empty segments (`//`), query strings, and fragments.
 */
export function isSafeExtensionEndpoint(path: string): boolean {
  if (typeof path !== 'string' || path.length > 200) return false;
  if (!SAFE_EXTENSION_ENDPOINT_REGEX.test(path)) return false;
  if (path.includes('..') || path.includes('//')) return false;
  return true;
}

export const customIntegrationDefinitionSchema = z.object({
  id: z.string().regex(EXTENSION_ID_REGEX, 'Extension ID must match ^[a-z0-9][a-z0-9-]{1,48}$'),
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(400).optional(),
  version: z.string().trim().min(1).max(40),
  basePath: z
    .string()
    .refine(
      (value) => /^\/api\/v1\/extensions\/[a-z0-9][a-z0-9-]{1,48}$/.test(value),
      'Extension basePath must start with /api/v1/extensions/<id>'
    ),
  capabilities: z.array(z.string().trim().min(1).max(80)).optional(),
  blocks: z.array(z.string().trim().min(1).max(80)).optional(),
});

export interface CustomIntegrationDefinition {
  id: string;
  name: string;
  description?: string;
  version: string;
  basePath: string;
  capabilities?: string[];
  blocks?: string[];
}

export const directoryFeedItemSchema = z.object({
  id: z.string().trim().min(1).max(120),
  title: z.string().trim().min(1).max(200),
  subtitle: z.string().trim().max(240).optional(),
  category: z.string().trim().max(120).optional(),
  location: z.string().trim().max(120).optional(),
  state: z.string().trim().max(60).optional(),
  postcode: z.string().trim().max(24).optional(),
  summary: z.string().trim().max(1000).optional(),
  url: safeOptionalHrefSchema.optional(),
  phone: z.string().trim().max(40).optional(),
  email: z.string().trim().max(160).optional(),
  badge: z.string().trim().max(60).optional(),
  tags: z.array(z.string().trim().min(1).max(60)).max(20).optional(),
  meta: z.record(z.string().trim().min(1).max(60), z.string().trim().max(240)).optional(),
});

export interface DirectoryFeedItem {
  id: string;
  title: string;
  subtitle?: string;
  category?: string;
  location?: string;
  state?: string;
  postcode?: string;
  summary?: string;
  url?: string;
  phone?: string;
  email?: string;
  badge?: string;
  tags?: string[];
  meta?: Record<string, string>;
}

export const directoryFeedQuerySchema = z.object({
  q: z.string().trim().max(200).optional(),
  category: z.string().trim().max(120).optional(),
  location: z.string().trim().max(120).optional(),
  state: z.string().trim().max(60).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(24),
  offset: z.coerce.number().int().min(0).max(10000).default(0),
});

export type DirectoryFeedQuery = z.infer<typeof directoryFeedQuerySchema>;

export interface DirectoryFeedResponse {
  items: DirectoryFeedItem[];
  total: number;
  categories: string[];
  locations: string[];
  source: string;
}

export const directoryFeedBlockPropsSchema = z.strictObject({
  heading: z.string().max(160).default('Find a Location or Service'),
  subheading: z.string().max(400).optional(),
  endpoint: z
    .string()
    .trim()
    .refine(
      isSafeExtensionEndpoint,
      'Endpoint must be a relative path matching /api/v1/extensions/<id>/...'
    )
    .default('/api/v1/extensions/directory/items'),
  searchPlaceholder: z.string().max(120).optional(),
  categoryLabel: z.string().max(80).optional(),
  locationLabel: z.string().max(80).optional(),
  emptyMessage: z.string().max(240).optional(),
  pageSize: z.number().int().min(3).max(48).default(12),
  columns: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(3),
  showSearch: z.boolean().default(true),
  showCategoryFilter: z.boolean().default(true),
  showLocationFilter: z.boolean().default(true),
  ctaLabel: z.string().max(80).optional(),
});

export type DirectoryFeedBlockProps = z.infer<typeof directoryFeedBlockPropsSchema>;
