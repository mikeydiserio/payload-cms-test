import { z } from 'zod';

/** UTM attribution helpers copied from nobs-cms `packages/shared/src/crm.ts` (lines 4-73). */
export const UTM_QUERY_PARAM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
  'msclkid',
] as const;

export const UTM_PARAM_KEYS = [
  ...UTM_QUERY_PARAM_KEYS,
  'referrer',
  'landingPage',
] as const;

export type UtmParamKey = (typeof UTM_PARAM_KEYS)[number];

const optionalBoundedUtmString = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((value) => (value === '' ? undefined : value))
    .optional();

export const utmParamsSchema = z.object({
  utm_source: optionalBoundedUtmString(200),
  utm_medium: optionalBoundedUtmString(200),
  utm_campaign: optionalBoundedUtmString(200),
  utm_term: optionalBoundedUtmString(200),
  utm_content: optionalBoundedUtmString(200),
  gclid: optionalBoundedUtmString(200),
  fbclid: optionalBoundedUtmString(200),
  msclkid: optionalBoundedUtmString(200),
  referrer: optionalBoundedUtmString(500),
  landingPage: optionalBoundedUtmString(500),
});

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
  referrer?: string;
  landingPage?: string;
}

/** Strips undefined/empty properties from parsed UTM params, returning null when nothing remains. */
export function cleanUtmParams(params: UtmParams | null | undefined): UtmParams | null {
  if (!params) return null;
  const cleaned: UtmParams = {};
  let hasAny = false;
  for (const key of UTM_PARAM_KEYS) {
    const raw = params[key];
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (trimmed.length > 0) {
        cleaned[key] = trimmed;
        hasAny = true;
      }
    }
  }
  return hasAny ? cleaned : null;
}
