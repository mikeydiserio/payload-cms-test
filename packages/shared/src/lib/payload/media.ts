import type { Media } from '../../payload-types'
import { isSafeAssetUrl } from '../shared/index'

type MediaRef = Media | number | string | null | undefined

/**
 * Public URL of a Media relation: the uploaded file when present, otherwise the
 * external URL the item references (see DECISIONS.md D10). Unpopulated ids return undefined.
 */
export function mediaUrl(media: MediaRef): string | undefined {
  if (!media || typeof media !== 'object') return undefined
  const url = media.url || media.externalUrl || undefined
  return url && isSafeAssetUrl(url) ? url : undefined
}

export function mediaAlt(media: MediaRef): string | undefined {
  if (!media || typeof media !== 'object') return undefined
  return media.alt || undefined
}
