import { permanentRedirect, redirect } from 'next/navigation'
import { getPayloadClient } from './client'
import { resolveLinkHref } from './links'

/**
 * Looks up a redirect from the redirects plugin for a path that matched no page,
 * and redirects to it. Returns normally when no redirect applies.
 */
export async function applyRedirect(path: string): Promise<void> {
  const trimmed = path.replace(/\/+$/, '') || '/'
  const candidates = [...new Set([trimmed, `${trimmed}/`, path])]
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'redirects',
    where: { from: { in: candidates } },
    limit: 1,
    depth: 1,
  })
  const match = docs[0]
  if (!match?.to) return

  const href = match.to.type === 'custom'
    ? match.to.url || undefined
    : resolveLinkHref({ type: 'reference', reference: match.to.reference ?? null })
  // Only same-site paths or absolute http(s) URLs an editor entered.
  if (!href || !(/^\/(?!\/)/.test(href) || /^https?:\/\//i.test(href))) return
  if (href.replace(/\/+$/, '') === trimmed) return

  if (match.type === '301' || match.type === '308') permanentRedirect(href)
  redirect(href)
}
