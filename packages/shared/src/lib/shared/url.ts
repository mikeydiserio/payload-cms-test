import { z } from 'zod';

/**
 * Returns true only for absolute http:// or https:// URLs (rejects javascript:, data:, vbscript:, file:, etc.).
 */
export function isSafeHttpUrl(value: string): boolean {
  return parseHttpUrl(value) !== undefined;
}

/**
 * Picks the public origin for canonical URLs, sitemaps and JSON-LD. The CMS setting
 * wins unless it is still a local address while the environment names a real one.
 */
export function resolvePublicSiteUrl(cmsUrl: string | null | undefined, envUrl: string): string {
  const isPublic = (value: string | null | undefined) => {
    const parsed = value ? parseHttpUrl(value) : undefined;
    return parsed !== undefined && !['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname);
  };
  const chosen = isPublic(cmsUrl) ? cmsUrl : isPublic(envUrl) ? envUrl : cmsUrl || envUrl;
  return (chosen || envUrl).replace(/\/+$/, '');
}

/**
 * Returns true only for absolute https:// URLs.
 */
export function isSafeHttpsUrl(value: string): boolean {
  return parseHttpUrl(value)?.protocol === 'https:';
}

function parseHttpUrl(value: string): URL | undefined {
  if (!/^https?:\/\/[^/\\]/i.test(value) || value.includes('\\') || hasControlChars(value)) {
    return undefined;
  }
  try {
    return new URL(value);
  } catch {
    return undefined;
  }
}

const FIXED_RELATIVE_ORIGIN = 'https://nobs.invalid';

function hasControlChars(value: string): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

function isSafeRelativePath(value: string): boolean {
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\')) {
    return false;
  }
  if (hasControlChars(value)) return false;
  try {
    const resolved = new URL(value, FIXED_RELATIVE_ORIGIN);
    return resolved.origin === FIXED_RELATIVE_ORIGIN;
  } catch {
    return false;
  }
}

/**
 * Returns true for safe navigation hrefs: relative paths starting with `/` (same-origin only),
 * `#` fragment anchors, `mailto:`, `tel:`, or `http:`/`https:` URLs.
 */
export function isSafeHref(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || hasControlChars(trimmed)) return false;
  if (trimmed.startsWith('/')) {
    return isSafeRelativePath(trimmed);
  }
  if (trimmed.startsWith('#')) {
    return true;
  }
  if (/^https?:/i.test(trimmed)) return isSafeHttpUrl(trimmed);
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'mailto:' || parsed.protocol === 'tel:';
  } catch {
    return false;
  }
}

export function isSafeSameOriginRedirectUrl(value: string): boolean {
  return isSafeRelativePath(value.trim());
}

/** Accepts same-origin paths and absolute HTTP(S) URLs from explicitly allowed origins. */
export function isSafeRedirectUrl(value: string, allowedOrigins?: readonly string[]): boolean {
  const trimmed = value.trim();
  if (isSafeSameOriginRedirectUrl(trimmed)) return true;
  if (!allowedOrigins?.length) return false;
  const url = parseHttpUrl(trimmed);
  return !!url && !url.username && !url.password && allowedOrigins.includes(url.origin);
}

/**
 * Returns true for safe image/asset URLs: same-origin relative paths (`/...`) or `http:`/`https:`.
 */
export function isSafeAssetUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) {
    return isSafeRelativePath(trimmed);
  }
  return isSafeHttpUrl(trimmed);
}

export const safeHttpUrlSchema = z
  .string()
  .trim()
  .url('Must be a valid http(s) URL')
  .refine(isSafeHttpUrl, 'URL must use http:// or https://');

export const safeOptionalHttpUrlSchema = z
  .string()
  .trim()
  .refine((v) => v === '' || isSafeHttpUrl(v), 'URL must use http:// or https://');

export const safeOptionalHttpsUrlSchema = z
  .string()
  .trim()
  .refine((v) => v === '' || isSafeHttpsUrl(v), 'URL must use https://');

export const safeAssetUrlSchema = z
  .string()
  .trim()
  .refine(isSafeAssetUrl, 'Asset URL must be a relative path or http(s) URL');

export const safeOptionalAssetUrlSchema = z
  .string()
  .trim()
  .refine((v) => v === '' || isSafeAssetUrl(v), 'Asset URL must be a relative path or http(s) URL');

export const safeHrefSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine(isSafeHref, 'Link must be a relative path, #anchor, mailto:, tel:, or http(s) URL');

export const safeOptionalHrefSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (v) => v === '' || isSafeHref(v),
    'Link must be a relative path, #anchor, mailto:, tel:, or http(s) URL'
  );

export function createSafeRedirectUrlSchema(allowedOrigins?: readonly string[]) {
  return z.string().trim().refine(
    (value) => isSafeRedirectUrl(value, allowedOrigins),
    allowedOrigins?.length
      ? 'Redirect URL must be a same-origin path or use an allowed origin'
      : 'Redirect URL must be a same-origin path starting with /'
  );
}

export const safeRedirectUrlSchema = createSafeRedirectUrlSchema();
