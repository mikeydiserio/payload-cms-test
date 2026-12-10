import { z } from 'zod';

export const appEnvSchema = z.enum(['dev', 'staging', 'preprod', 'prod']);
export type AppEnv = z.infer<typeof appEnvSchema>;

export const dbDriverSchema = z.enum(['pglite', 'postgres']);
export type DbDriver = z.infer<typeof dbDriverSchema>;

export const storageDriverSchema = z.enum(['local', 's3', 'r2']);
export type StorageDriver = z.infer<typeof storageDriverSchema>;

export const RESERVED_SLUGS = ['admin', 'api', 'blog', 'search', 'uploads', 'robots.txt', 'sitemap.xml', '_next'] as const;

export function isReservedSlug(slug: string): boolean {
  const normalized = slug.trim().toLowerCase();
  return RESERVED_SLUGS.some((reserved) => reserved === normalized);
}

export function isReservedRoutePath(path: string): boolean {
  const [firstSegment = ''] = path.trim().replace(/^\/+/, '').split(/[/?#]/, 1);
  return isReservedSlug(firstSegment);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function normalizePageSlug(input: string): string {
  return input.toLowerCase().trim()
    .replace(/[^a-z0-9_\s/-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .split('/')
    .map((segment) => segment.replace(/^-|-$/g, ''))
    .filter((segment) => /[a-z0-9]/.test(segment))
    .join('/');
}

export function buildRoutePath(
  type: 'PAGE' | 'POST' | 'CUSTOM',
  slug: string,
  customTypeKey?: string | null
): string {
  // The editor calls this for incomplete input while the content schemas reject empty slugs on save.
  const cleanSlug = (type === 'PAGE' ? normalizePageSlug(slug) : slugify(slug)) || 'untitled';
  if (type === 'PAGE') {
    if (cleanSlug === 'home' || cleanSlug === 'index') {
      return '/';
    }
    return `/${cleanSlug}`;
  }
  if (type === 'POST') {
    return `/blog/${cleanSlug}`;
  }
  const prefix = slugify(customTypeKey ?? '') || 'custom';
  return `/${prefix}/${cleanSlug}`;
}
