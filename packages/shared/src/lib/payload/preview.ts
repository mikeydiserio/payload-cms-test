/**
 * Only same-site, single-slash paths are accepted as preview targets, so the
 * preview routes can't be used as an open redirect (`//evil.com`, `https://…`, `/\evil`).
 */
export function safePreviewPath(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\')) return '/'
  try {
    const url = new URL(raw, 'http://local.invalid')
    return url.origin === 'http://local.invalid' ? `${url.pathname}${url.search}` : '/'
  } catch {
    return '/'
  }
}
