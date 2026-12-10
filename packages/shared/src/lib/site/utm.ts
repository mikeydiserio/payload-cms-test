import {
  UTM_PARAM_KEYS,
  UTM_QUERY_PARAM_KEYS,
  cleanUtmParams,
  type UtmParams,
} from '../shared/index';

export const UTM_STORAGE_KEY = 'nobs_utm_v1';

/** Reads previously captured UTM & click-ID attribution parameters from sessionStorage. */
export function readStoredUtmParams(): UtmParams | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    const candidate: UtmParams = {};
    const record = parsed as Record<string, unknown>;
    for (const key of UTM_PARAM_KEYS) {
      const value = record[key];
      if (typeof value === 'string') {
        candidate[key] = value;
      }
    }
    return cleanUtmParams(candidate);
  } catch {
    return null;
  }
}

/**
 * Captures UTM query parameters, ad click IDs, external referrer, and landing page
 * into sessionStorage so attribution persists across client-side navigations.
 * Returns null when no attribution signals exist in the current URL or session.
 */
export function captureUtmParams(): UtmParams | null {
  if (typeof window === 'undefined') return null;

  const existing = readStoredUtmParams() ?? {};
  const fromQuery: UtmParams = {};
  let hasQueryAttribution = false;

  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of UTM_QUERY_PARAM_KEYS) {
      const raw = params.get(key);
      if (raw) {
        const trimmed = raw.trim().slice(0, 200);
        if (trimmed) {
          fromQuery[key] = trimmed;
          hasQueryAttribution = true;
        }
      }
    }
  } catch {
    // Ignore malformed search string
  }

  let externalReferrer: string | undefined;
  if (typeof document !== 'undefined' && document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer);
      if (referrerUrl.origin !== window.location.origin) {
        externalReferrer = document.referrer.trim().slice(0, 500);
      }
    } catch {
      // Ignore malformed referrer URL
    }
  }

  if (!hasQueryAttribution && !externalReferrer) {
    return cleanUtmParams(existing);
  }

  const landingPage = `${window.location.pathname}${window.location.search}`.slice(0, 500);
  const merged: UtmParams = {
    ...existing,
    ...fromQuery,
    ...(existing.referrer
      ? { referrer: existing.referrer }
      : externalReferrer
        ? { referrer: externalReferrer }
        : {}),
    landingPage: existing.landingPage ?? landingPage,
  };

  const cleaned = cleanUtmParams(merged);
  if (cleaned) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(cleaned));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }
  return cleaned;
}
