import {
  COOKIE_CONSENT_COOKIE_NAME,
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_MAX_AGE_SECONDS,
  COOKIE_CONSENT_OPEN_EVENT,
  type CookieConsentPreferences,
} from '../../../lib/shared/index';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toConsentPreferences(value: unknown): CookieConsentPreferences | null {
  if (!isRecord(value)) return null;
  const { version, analytics, marketing, updatedAt } = value;
  if (typeof version !== 'string' || typeof analytics !== 'boolean' || typeof marketing !== 'boolean') {
    return null;
  }
  return { version, analytics, marketing, updatedAt: typeof updatedAt === 'string' ? updatedAt : '' };
}

function parseConsentValue(raw: string): CookieConsentPreferences | null {
  try {
    return toConsentPreferences(JSON.parse(decodeURIComponent(raw)));
  } catch {
    return null;
  }
}

/**
 * Read the visitor's stored consent. Returns `null` when there is no cookie, the cookie
 * is malformed, or it was saved for a different `version` (so the visitor is re-prompted).
 */
export function readConsentCookie(version: string): CookieConsentPreferences | null {
  if (typeof document === 'undefined') return null;
  const prefix = `${COOKIE_CONSENT_COOKIE_NAME}=`;
  const entry = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));
  if (!entry) return null;
  const preferences = parseConsentValue(entry.slice(prefix.length));
  return preferences && preferences.version === version ? preferences : null;
}

/** Persist consent for 180 days and notify listeners (e.g. analytics loaders) immediately. */
export function writeConsentCookie(preferences: CookieConsentPreferences): void {
  if (typeof document === 'undefined') return;
  const value = encodeURIComponent(JSON.stringify(preferences));
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE_CONSENT_COOKIE_NAME}=${value}; Path=/; SameSite=Lax; Max-Age=${COOKIE_CONSENT_MAX_AGE_SECONDS}${secure}`;
  window.dispatchEvent(new CustomEvent<CookieConsentPreferences>(COOKIE_CONSENT_EVENT, { detail: preferences }));
}

/** Subscribe to consent changes. Returns an unsubscribe function. */
export function subscribeConsentChange(callback: (preferences: CookieConsentPreferences) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (event: Event) => {
    if (!(event instanceof CustomEvent)) return;
    const preferences = toConsentPreferences(event.detail);
    if (preferences) callback(preferences);
  };
  window.addEventListener(COOKIE_CONSENT_EVENT, listener);
  return () => window.removeEventListener(COOKIE_CONSENT_EVENT, listener);
}

/** Reopen the consent banner's preference panel (e.g. from a footer "Cookie Settings" link). */
export function openCookiePreferences(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(COOKIE_CONSENT_OPEN_EVENT));
}

/** Subscribe to requests to reopen the consent banner. Returns an unsubscribe function. */
export function subscribeCookiePreferencesOpen(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(COOKIE_CONSENT_OPEN_EVENT, callback);
  return () => window.removeEventListener(COOKIE_CONSENT_OPEN_EVENT, callback);
}
