// Ported from @nobs-cms/shared/settings. Trimmed: SETTINGS_PATCH_SCHEMAS (backend-only; depended on
// crm/emails/review modules) was removed. All other exports are unchanged.
import { z } from 'zod';
import {
  safeHrefSchema,
  safeHttpUrlSchema,
  safeOptionalAssetUrlSchema,
  safeOptionalHrefSchema,
  safeOptionalHttpsUrlSchema,
} from './url';

const navigationItemFields = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(80),
  href: safeHrefSchema,
  openInNewTab: z.boolean().optional(),
  parentId: z.string().min(1).optional(),
}).strict();
export const navigationItemSchema = navigationItemFields.extend({
  openInNewTab: z.boolean().default(false),
});
export type NavigationItem = z.infer<typeof navigationItemSchema>;

const generalFields = z.object({
  siteName: z.string().min(1).max(120),
  tagline: z.string().max(240),
  siteUrl: safeHttpUrlSchema,
  logoUrl: safeOptionalAssetUrlSchema,
  robotsDisallowAll: z.boolean(),
}).strict();
export const generalSettingsSchema = generalFields.extend({
  siteName: generalFields.shape.siteName.default('NoBS CMS Site'),
  tagline: generalFields.shape.tagline.default('A fast, modern, no-bloat CMS'),
  siteUrl: generalFields.shape.siteUrl.default('http://localhost:3000'),
  logoUrl: generalFields.shape.logoUrl.default(''),
  robotsDisallowAll: generalFields.shape.robotsDisallowAll.default(false),
});
export type GeneralSettings = z.infer<typeof generalSettingsSchema>;

const navigationFields = z.object({
  primary: z.array(navigationItemFields),
  footer: z.array(navigationItemFields),
}).strict();
export const navigationSettingsSchema = navigationFields.extend({
  primary: z.array(navigationItemSchema).default([]),
  footer: z.array(navigationItemSchema).default([]),
});
export type NavigationSettings = z.infer<typeof navigationSettingsSchema>;

const seoDefaultsFields = z.object({
  titleTemplate: z.string(),
  defaultDescription: z.string().max(320),
  defaultOgImage: safeOptionalAssetUrlSchema,
}).strict();
export const seoDefaultsSettingsSchema = seoDefaultsFields.extend({
  titleTemplate: seoDefaultsFields.shape.titleTemplate.default('%s | NoBS CMS'),
  defaultDescription: seoDefaultsFields.shape.defaultDescription.default('Built with NoBS CMS'),
  defaultOgImage: seoDefaultsFields.shape.defaultOgImage.default(''),
});
export type SeoDefaultsSettings = z.infer<typeof seoDefaultsSettingsSchema>;

export function isValidGa4TrackingId(value: string): boolean {
  return /^G-[A-Z0-9]+$/i.test(value);
}

export function isValidPlausibleDomain(value: string): boolean {
  return /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(value);
}

export function isValidPostHogProjectToken(value: string): boolean {
  return /^[a-zA-Z0-9_-]{8,128}$/.test(value);
}

export function isValidGtmContainerId(value: string): boolean {
  return /^GTM-[A-Z0-9]{4,12}$/i.test(value);
}

export function isValidMetaPixelId(value: string): boolean {
  return /^\d{8,20}$/.test(value);
}

export function isValidLinkedInPartnerId(value: string): boolean {
  return /^\d{3,12}$/.test(value);
}

const marketingTagIdSchema = z.string().trim().max(32);

const analyticsFields = z.object({
  enabled: z.boolean(),
  provider: z.enum(['none', 'ga4', 'plausible', 'posthog', 'custom']),
  trackingId: z.string().max(128),
  scriptUrl: safeOptionalHttpsUrlSchema,
  gtmContainerId: marketingTagIdSchema,
  metaPixelId: marketingTagIdSchema,
  linkedInPartnerId: marketingTagIdSchema,
}).strict();

const analyticsTrackingIdValidators = {
  ga4: isValidGa4TrackingId,
  plausible: isValidPlausibleDomain,
  posthog: isValidPostHogProjectToken,
};

const marketingTagIdRules = [
  { field: 'gtmContainerId', isValid: isValidGtmContainerId, label: 'Google Tag Manager container ID' },
  { field: 'metaPixelId', isValid: isValidMetaPixelId, label: 'Meta Pixel ID' },
  { field: 'linkedInPartnerId', isValid: isValidLinkedInPartnerId, label: 'LinkedIn partner ID' },
] as const;

export const analyticsSettingsSchema = analyticsFields.extend({
  enabled: analyticsFields.shape.enabled.default(false),
  provider: analyticsFields.shape.provider.default('none'),
  trackingId: analyticsFields.shape.trackingId.default(''),
  scriptUrl: analyticsFields.shape.scriptUrl.default(''),
  gtmContainerId: analyticsFields.shape.gtmContainerId.default(''),
  metaPixelId: analyticsFields.shape.metaPixelId.default(''),
  linkedInPartnerId: analyticsFields.shape.linkedInPartnerId.default(''),
}).superRefine((settings, context) => {
  if (!settings.enabled) return;
  const { provider, trackingId } = settings;
  if (
    trackingId &&
    provider !== 'none' &&
    provider !== 'custom' &&
    !analyticsTrackingIdValidators[provider](trackingId)
  ) {
    context.addIssue({
      code: 'custom',
      path: ['trackingId'],
      message: `Invalid tracking ID for the ${provider} provider`,
    });
  }
  for (const { field, isValid, label } of marketingTagIdRules) {
    if (settings[field] && !isValid(settings[field])) {
      context.addIssue({ code: 'custom', path: [field], message: `Invalid ${label}` });
    }
  }
});
export type AnalyticsSettings = z.infer<typeof analyticsSettingsSchema>;

const hexColorSchema = z.string().regex(
  /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,
  'Must be a valid hex color'
);
const fontFamilySchema = z.string().max(200).refine(
  (font) => !/[^a-z0-9 ,_'"-]|url|expression/i.test(font),
  'Font family must contain safe CSS font names'
);
const themeFields = z.object({
  primaryColor: hexColorSchema,
  accentColor: hexColorSchema,
  fontFamily: fontFamilySchema,
  borderRadius: z.enum(['none', 'sm', 'md', 'lg']),
}).strict();
export const themeSettingsSchema = themeFields.extend({
  primaryColor: themeFields.shape.primaryColor.default('#18181b'),
  accentColor: themeFields.shape.accentColor.default('#2563eb'),
  fontFamily: themeFields.shape.fontFamily.default('Inter, system-ui, -apple-system, sans-serif'),
  borderRadius: themeFields.shape.borderRadius.default('md'),
});
export type ThemeSettings = z.infer<typeof themeSettingsSchema>;

const headerFields = z.object({
  logoUrl: safeOptionalAssetUrlSchema,
  logoAlt: z.string().max(120),
  phoneLabel: z.string().max(60),
  phoneDisplay: z.string().max(60),
  phoneHref: safeOptionalHrefSchema,
  ctaLabel: z.string().max(60),
  ctaHref: safeOptionalHrefSchema,
  ctaOpenInNewTab: z.boolean(),
}).strict();
export const headerSettingsSchema = headerFields.extend({
  logoUrl: headerFields.shape.logoUrl.default(''),
  logoAlt: headerFields.shape.logoAlt.default(''),
  phoneLabel: headerFields.shape.phoneLabel.default('Call Us'),
  phoneDisplay: headerFields.shape.phoneDisplay.default('1300 99 WORK (9675)'),
  phoneHref: headerFields.shape.phoneHref.default('tel:1300999675'),
  ctaLabel: headerFields.shape.ctaLabel.default('Contact Us'),
  ctaHref: headerFields.shape.ctaHref.default('/contact-us/'),
  ctaOpenInNewTab: headerFields.shape.ctaOpenInNewTab.default(false),
});
export type HeaderSettings = z.infer<typeof headerSettingsSchema>;

const footerLinkItemFields = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(120),
  href: safeHrefSchema,
  openInNewTab: z.boolean().optional(),
}).strict();
export const footerLinkItemSchema = footerLinkItemFields.extend({
  openInNewTab: z.boolean().default(false),
});
export type FooterLinkItem = z.infer<typeof footerLinkItemSchema>;

export const footerSocialItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(60),
  mark: z.string().min(1).max(8),
  href: safeHrefSchema,
}).strict();
export type FooterSocialItem = z.infer<typeof footerSocialItemSchema>;

const footerFields = z.object({
  logoUrl: safeOptionalAssetUrlSchema,
  address: z.string().max(240),
  phoneDisplay: z.string().max(60),
  phoneHref: safeOptionalHrefSchema,
  email: z.string().max(160),
  aboutHeading: z.string().max(80),
  aboutLinks: z.array(footerLinkItemFields).optional(),
  socialHeading: z.string().max(80),
  socialLinks: z.array(footerSocialItemSchema).optional(),
  acknowledgementText: z.string().max(1000).optional(),
  showBrands: z.boolean(),
  copyrightText: z.string().max(160),
}).strict();
export const footerSettingsSchema = footerFields.extend({
  logoUrl: footerFields.shape.logoUrl.default(''),
  address: footerFields.shape.address.default('192 High Street Northcote, VIC 3070'),
  phoneDisplay: footerFields.shape.phoneDisplay.default('1300 99 WORK (9675)'),
  phoneHref: footerFields.shape.phoneHref.default('tel:1300999675'),
  email: footerFields.shape.email.default('info@intowork.com.au'),
  aboutHeading: footerFields.shape.aboutHeading.default('About'),
  aboutLinks: z.array(footerLinkItemSchema).optional(),
  socialHeading: footerFields.shape.socialHeading.default('Follow Us On Socials'),
  showBrands: footerFields.shape.showBrands.default(true),
  copyrightText: footerFields.shape.copyrightText.default(''),
});
export type FooterSettings = z.infer<typeof footerSettingsSchema>;

/**
 * Site-wide bot and spam protection for public form submissions.
 * The Turnstile secret key is never stored here; it comes only from the backend
 * `TURNSTILE_SECRET_KEY` environment variable.
 */
const spamProtectionFields = z.object({
  turnstileEnabled: z.boolean(),
  turnstileSiteKey: z.string().trim().max(200),
  honeypotEnabled: z.boolean(),
  minSubmitTimeMs: z.number().int().min(0).max(30_000),
  rateLimitWindowSec: z.number().int().min(10).max(86_400),
  rateLimitMaxRequests: z.number().int().min(1).max(1_000),
}).strict();
export const spamProtectionSettingsSchema = spamProtectionFields.extend({
  turnstileEnabled: spamProtectionFields.shape.turnstileEnabled.default(false),
  turnstileSiteKey: spamProtectionFields.shape.turnstileSiteKey.default(''),
  honeypotEnabled: spamProtectionFields.shape.honeypotEnabled.default(true),
  minSubmitTimeMs: spamProtectionFields.shape.minSubmitTimeMs.default(1_500),
  rateLimitWindowSec: spamProtectionFields.shape.rateLimitWindowSec.default(600),
  rateLimitMaxRequests: spamProtectionFields.shape.rateLimitMaxRequests.default(20),
});
export type SpamProtectionSettings = z.infer<typeof spamProtectionSettingsSchema>;

/** Public subset sent alongside a form so the frontend knows which checks to render. */
export interface PublicFormSpamProtection {
  turnstileEnabled: boolean;
  turnstileSiteKey: string;
  honeypotEnabled: boolean;
  minSubmitTimeMs: number;
  /** Short HMAC-signed server timestamp issued when the form schema was fetched. */
  loadedAtToken?: string;
}

const cookieConsentFields = z.object({
  enabled: z.boolean(),
  consentVersion: z.string().trim().min(1).max(32),
  bannerTitle: z.string().max(120),
  bannerDescription: z.string().max(500),
  privacyPolicyUrl: safeOptionalHrefSchema,
  privacyPolicyLabel: z.string().max(60),
  acceptAllLabel: z.string().max(40),
  rejectAllLabel: z.string().max(40),
  customizeLabel: z.string().max(40),
  analyticsDescription: z.string().max(240),
  marketingDescription: z.string().max(240),
  defaultAnalytics: z.boolean(),
  defaultMarketing: z.boolean(),
}).strict();
export const cookieConsentSettingsSchema = cookieConsentFields.extend({
  enabled: cookieConsentFields.shape.enabled.default(false),
  consentVersion: cookieConsentFields.shape.consentVersion.default('1'),
  bannerTitle: cookieConsentFields.shape.bannerTitle.default('We use cookies'),
  bannerDescription: cookieConsentFields.shape.bannerDescription.default(
    'We use essential cookies to make this site work and optional analytics or marketing cookies with your permission.'
  ),
  privacyPolicyUrl: cookieConsentFields.shape.privacyPolicyUrl.default(''),
  privacyPolicyLabel: cookieConsentFields.shape.privacyPolicyLabel.default('Privacy Policy'),
  acceptAllLabel: cookieConsentFields.shape.acceptAllLabel.default('Accept all'),
  rejectAllLabel: cookieConsentFields.shape.rejectAllLabel.default('Reject non-essential'),
  customizeLabel: cookieConsentFields.shape.customizeLabel.default('Customize'),
  analyticsDescription: cookieConsentFields.shape.analyticsDescription.default(
    'Helps us understand how visitors use the site.'
  ),
  marketingDescription: cookieConsentFields.shape.marketingDescription.default(
    'Used to measure campaigns and deliver relevant ads.'
  ),
  defaultAnalytics: cookieConsentFields.shape.defaultAnalytics.default(false),
  defaultMarketing: cookieConsentFields.shape.defaultMarketing.default(false),
});
export type CookieConsentSettings = z.infer<typeof cookieConsentSettingsSchema>;

/** Name of the first-party cookie that stores a visitor's consent choices. */
export const COOKIE_CONSENT_COOKIE_NAME = 'nobs_consent';
/** Window event dispatched with `CookieConsentPreferences` whenever consent is saved. */
export const COOKIE_CONSENT_EVENT = 'nobs:consent-change';
/** Window event that asks the consent banner to reopen its preferences panel. */
export const COOKIE_CONSENT_OPEN_EVENT = 'nobs:consent-open';
/** 180 days, in seconds. */
export const COOKIE_CONSENT_MAX_AGE_SECONDS = 15_552_000;

/** A visitor's stored consent. Essential cookies are always allowed and are not stored. */
export interface CookieConsentPreferences {
  version: string;
  analytics: boolean;
  marketing: boolean;
  /** ISO timestamp of when the visitor saved this choice. */
  updatedAt: string;
}

export const siteSettingKeySchema = z.enum([
  'general',
  'navigation',
  'seo_defaults',
  'analytics',
  'theme',
  'header',
  'footer',
  'spam_protection',
  'cookie_consent',
  'crm_integrations',
  'email',
  'editorial_workflow',
  'structured_data',
]);
export type SiteSettingKey = z.infer<typeof siteSettingKeySchema>;

function normalizeNavRoutePath(rawHref: string): string {
  const trimmed = rawHref.trim();
  if (!trimmed || trimmed === '/') return '/';
  const [pathname = ''] = trimmed.split(/[?#]/, 1);
  if (!pathname.startsWith('/')) return trimmed;
  return pathname.replace(/\/+$/, '') || '/';
}

function isPlainInternalNavPath(rawHref: string): boolean {
  const trimmed = rawHref.trim();
  return trimmed.startsWith('/') && !trimmed.includes('?') && !trimmed.includes('#');
}

export function findParentNavItemId(
  primary: readonly NavigationItem[],
  routePath: string
): string | undefined {
  const normalized = normalizeNavRoutePath(routePath);
  const segments = normalized.split('/').filter(Boolean);
  if (segments.length <= 1) return undefined;

  const byId = new Map(primary.map((item) => [item.id, item]));
  const rootIdOf = (item: NavigationItem): string => {
    let current: NavigationItem = item;
    const seen = new Set<string>([current.id]);
    while (current.parentId) {
      const parent = byId.get(current.parentId);
      if (!parent || seen.has(parent.id)) break;
      seen.add(parent.id);
      current = parent;
    }
    return current.id;
  };

  for (let len = segments.length - 1; len >= 1; len -= 1) {
    const prefix = `/${segments.slice(0, len).join('/')}`;

    const exactRoot = primary.find(
      (item) => !item.parentId && isPlainInternalNavPath(item.href) && normalizeNavRoutePath(item.href) === prefix
    );
    if (exactRoot) return exactRoot.id;

    const exactAny = primary.find(
      (item) => isPlainInternalNavPath(item.href) && normalizeNavRoutePath(item.href) === prefix
    );
    if (exactAny) return rootIdOf(exactAny);

    const prefixRoot = primary.find(
      (item) =>
        !item.parentId &&
        isPlainInternalNavPath(item.href) &&
        normalizeNavRoutePath(item.href).startsWith(`${prefix}/`)
    );
    if (prefixRoot) return prefixRoot.id;

    const prefixAny = primary.find(
      (item) =>
        isPlainInternalNavPath(item.href) &&
        normalizeNavRoutePath(item.href).startsWith(`${prefix}/`)
    );
    if (prefixAny) return rootIdOf(prefixAny);
  }

  return undefined;
}

export function addPageToNavigation(
  navigation: NavigationSettings,
  page: { id: string; title: string; routePath: string }
): { navigation: NavigationSettings; added: boolean } {
  const normalizedRoute = normalizeNavRoutePath(page.routePath);
  const exists = navigation.primary.some(
    (item) => isPlainInternalNavPath(item.href) && normalizeNavRoutePath(item.href) === normalizedRoute
  );
  if (exists) {
    return { navigation, added: false };
  }

  const parentId = findParentNavItemId(navigation.primary, normalizedRoute);
  const label = page.title.trim().slice(0, 80) || 'Untitled';
  const newItem: NavigationItem = {
    id: page.id,
    label,
    href: normalizedRoute,
    openInNewTab: false,
    ...(parentId ? { parentId } : {}),
  };

  const nextPrimary = [...navigation.primary];
  if (parentId) {
    const byId = new Map(nextPrimary.map((item) => [item.id, item]));
    const belongsToParent = (item: NavigationItem): boolean => {
      if (item.id === parentId) return true;
      let current: NavigationItem | undefined = item;
      const seen = new Set<string>();
      while (current?.parentId && !seen.has(current.id)) {
        if (current.parentId === parentId) return true;
        seen.add(current.id);
        current = byId.get(current.parentId);
      }
      return false;
    };

    let insertAfter = -1;
    nextPrimary.forEach((item, idx) => {
      if (belongsToParent(item)) insertAfter = idx;
    });
    if (insertAfter >= 0) {
      nextPrimary.splice(insertAfter + 1, 0, newItem);
    } else {
      nextPrimary.push(newItem);
    }
  } else {
    nextPrimary.push(newItem);
  }

  return {
    navigation: {
      ...navigation,
      primary: nextPrimary,
    },
    added: true,
  };
}
