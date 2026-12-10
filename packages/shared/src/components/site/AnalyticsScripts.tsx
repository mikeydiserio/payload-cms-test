'use client';

import Script from 'next/script';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import {
  COOKIE_CONSENT_COOKIE_NAME,
  isSafeHttpsUrl,
  isValidGa4TrackingId,
  isValidGtmContainerId,
  isValidLinkedInPartnerId,
  isValidMetaPixelId,
  isValidPlausibleDomain,
  isValidPostHogProjectToken,
  type CookieConsentPreferences,
  type LayoutDeliveryPayload,
} from '../../lib/shared/index';
import { readConsentCookie, subscribeConsentChange } from '../ui/index';

type AnalyticsConfig = LayoutDeliveryPayload['site']['analytics'];
type CookieConsentConfig = NonNullable<LayoutDeliveryPayload['site']['cookieConsent']>;

type ResolvedAnalytics =
  | { provider: 'ga4'; trackingId: string }
  | { provider: 'plausible'; domain: string; src: string }
  | { provider: 'posthog'; projectToken: string; apiHost: string }
  | { provider: 'custom'; src: string };

/** Tags that run alongside the primary analytics provider. */
interface MarketingTags {
  gtmContainerId: string | null;
  metaPixelId: string | null;
  linkedInPartnerId: string | null;
}

type WindowFunction = (...args: unknown[]) => void;

const POSTHOG_SNIPPET = `!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);`;

const META_PIXEL_SNIPPET = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');`;

const LINKEDIN_INSIGHT_SNIPPET = `(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}var s=document.getElementsByTagName('script')[0];var b=document.createElement('script');b.type='text/javascript';b.async=true;b.src='https://snap.licdn.com/li.lms-analytics/insight.min.js';s.parentNode.insertBefore(b,s);})(window.lintrk);`;

function serializeInlineString(value: string): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/** Validate provider identifiers and URLs once; anything unsafe resolves to `null`. */
function resolveAnalytics(analytics: AnalyticsConfig): ResolvedAnalytics | null {
  const trackingId = analytics.trackingId?.trim() ?? '';

  if (analytics.provider === 'ga4' && trackingId) {
    return isValidGa4TrackingId(trackingId) ? { provider: 'ga4', trackingId } : null;
  }

  if (analytics.provider === 'plausible' && trackingId) {
    const src = analytics.scriptUrl || 'https://plausible.io/js/script.js';
    if (!isValidPlausibleDomain(trackingId) || !isSafeHttpsUrl(src)) return null;
    return { provider: 'plausible', domain: trackingId, src };
  }

  if (analytics.provider === 'posthog' && trackingId) {
    const rawHost = analytics.scriptUrl || 'https://us.i.posthog.com';
    if (!isValidPostHogProjectToken(trackingId) || !isSafeHttpsUrl(rawHost)) return null;
    return { provider: 'posthog', projectToken: trackingId, apiHost: new URL(rawHost).origin };
  }

  if (analytics.provider === 'custom' && analytics.scriptUrl) {
    return isSafeHttpsUrl(analytics.scriptUrl) ? { provider: 'custom', src: analytics.scriptUrl } : null;
  }

  return null;
}

/** Validate tag IDs; a missing or malformed ID resolves to `null` so nothing is rendered for it. */
function resolveMarketingTags(analytics: AnalyticsConfig): MarketingTags {
  const resolveId = (value: string | undefined, isValid: (id: string) => boolean) => {
    const id = value?.trim() ?? '';
    return isValid(id) ? id : null;
  };
  return {
    gtmContainerId: resolveId(analytics.gtmContainerId, isValidGtmContainerId),
    metaPixelId: resolveId(analytics.metaPixelId, isValidMetaPixelId),
    linkedInPartnerId: resolveId(analytics.linkedInPartnerId, isValidLinkedInPartnerId),
  };
}

function GtagLoader({ trackingId }: { trackingId: string }) {
  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(trackingId)}`}
      strategy="afterInteractive"
    />
  );
}

// No <noscript> iframe fallback: the site's CSP `frame-src` blocks googletagmanager.com.
function GtmScript({ containerId }: { containerId: string }) {
  return (
    <Script id="nobs-gtm-init" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(i);f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${serializeInlineString(containerId)});`}
    </Script>
  );
}

function MetaPixelScript({ pixelId }: { pixelId: string }) {
  return (
    <Script id="nobs-meta-pixel-init" strategy="afterInteractive">
      {`${META_PIXEL_SNIPPET}
fbq('init', ${serializeInlineString(pixelId)});
fbq('track', 'PageView');`}
    </Script>
  );
}

function LinkedInInsightScript({ partnerId }: { partnerId: string }) {
  return (
    <Script id="nobs-linkedin-insight-init" strategy="afterInteractive">
      {`window._linkedin_partner_id = ${serializeInlineString(partnerId)};
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(window._linkedin_partner_id);
${LINKEDIN_INSIGHT_SNIPPET}`}
    </Script>
  );
}

function getWindowFunction(target: unknown, name: string): WindowFunction | null {
  if (typeof target !== 'object' || target === null) return null;
  const value: unknown = Reflect.get(target, name);
  return typeof value === 'function' ? (value as WindowFunction) : null;
}

function toGoogleConsent({ analytics, marketing }: Pick<CookieConsentPreferences, 'analytics' | 'marketing'>) {
  const ads = marketing ? 'granted' : 'denied';
  return {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  };
}

/** Current consent for `version`; `null` on the server, during hydration, or before the visitor chooses. */
function useStoredConsent(version: string): CookieConsentPreferences | null {
  const cookieSnapshot = useSyncExternalStore(
    subscribeConsentChange,
    () => document.cookie,
    () => null,
  );
  return cookieSnapshot === null ? null : readConsentCookie(version);
}

/**
 * Consent Mode v2 for GA4 and GTM. Must render before either tag: storage is denied by
 * default, then the stored choice is applied. Live `nobs:consent-change` events push a
 * `consent update` command plus a `nobs_consent_update` event that GTM triggers can use.
 */
function GoogleConsentMode({ consentVersion }: { consentVersion: string }) {
  useEffect(
    () =>
      subscribeConsentChange((preferences) => {
        if (preferences.version !== consentVersion) return;
        getWindowFunction(window, 'gtag')?.('consent', 'update', toGoogleConsent(preferences));
        const dataLayer: unknown = Reflect.get(window, 'dataLayer');
        if (Array.isArray(dataLayer)) {
          dataLayer.push({
            event: 'nobs_consent_update',
            nobs_consent: { analytics: preferences.analytics, marketing: preferences.marketing },
          });
        }
      }),
    [consentVersion],
  );

  const cookiePattern = `(?:^|;\\s*)${COOKIE_CONSENT_COOKIE_NAME}=([^;]*)`;
  return (
    <Script id="nobs-consent-defaults" strategy="afterInteractive">
      {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', functionality_storage: 'granted', security_storage: 'granted', wait_for_update: 500 });
gtag('set', 'ads_data_redaction', true);
(function(){try{var m=document.cookie.match(new RegExp(${serializeInlineString(cookiePattern)}));if(!m)return;var c=JSON.parse(decodeURIComponent(m[1]));if(!c||c.version!==${serializeInlineString(consentVersion)})return;var ads=c.marketing===true?'granted':'denied';gtag('consent','update',{analytics_storage:c.analytics===true?'granted':'denied',ad_storage:ads,ad_user_data:ads,ad_personalization:ads});window.dataLayer.push({event:'nobs_consent_update',nobs_consent:{analytics:c.analytics===true,marketing:c.marketing===true}});}catch(e){}})();`}
    </Script>
  );
}

/** GA4 behind Consent Mode; `gtag` is defined by `GoogleConsentMode`. */
function ConsentModeGa4({ trackingId }: { trackingId: string }) {
  return (
    <>
      <Script id="nobs-ga4-init" strategy="afterInteractive">
        {`gtag('js', new Date());
gtag('config', ${serializeInlineString(trackingId)});`}
      </Script>
      <GtagLoader trackingId={trackingId} />
    </>
  );
}

/** PostHog loads only after analytics consent and opts out again if consent is withdrawn. */
function ConsentGatedPostHog({
  projectToken,
  apiHost,
  analyticsGranted,
}: {
  projectToken: string;
  apiHost: string;
  analyticsGranted: boolean;
}) {
  const prevGrantedRef = useRef<boolean | null>(null);

  useEffect(() => {
    const prev = prevGrantedRef.current;
    prevGrantedRef.current = analyticsGranted;
    // Skip redundant opt_in calls on SPA route remounts when consent has not changed.
    if (prev === null && analyticsGranted) return;
    if (prev === analyticsGranted) return;
    const posthog: unknown = Reflect.get(window, 'posthog');
    const method = analyticsGranted ? 'opt_in_capturing' : 'opt_out_capturing';
    getWindowFunction(posthog, method)?.call(posthog);
  }, [analyticsGranted]);

  if (!analyticsGranted) return null;
  return (
    <Script id="nobs-posthog-init" strategy="afterInteractive">
      {`${POSTHOG_SNIPPET}
posthog.init(${serializeInlineString(projectToken)}, { api_host: ${serializeInlineString(apiHost)} });
posthog.opt_in_capturing();`}
    </Script>
  );
}

/** Meta Pixel loads only after marketing consent and is revoked if consent is withdrawn. */
function ConsentGatedMetaPixel({ pixelId, marketingGranted }: { pixelId: string; marketingGranted: boolean }) {
  const prevGrantedRef = useRef<boolean | null>(null);

  useEffect(() => {
    const prev = prevGrantedRef.current;
    prevGrantedRef.current = marketingGranted;
    // Skip redundant grant calls on SPA route remounts when consent has not changed.
    if (prev === null && marketingGranted) return;
    if (prev === marketingGranted) return;
    getWindowFunction(window, 'fbq')?.('consent', marketingGranted ? 'grant' : 'revoke');
  }, [marketingGranted]);

  return marketingGranted ? <MetaPixelScript pixelId={pixelId} /> : null;
}

/**
 * LinkedIn Insight loads only after marketing consent. LinkedIn has no revoke API: if consent
 * is withdrawn the tag is not loaded again, but one already loaded stays until a full reload.
 */
function ConsentGatedLinkedIn({ partnerId, marketingGranted }: { partnerId: string; marketingGranted: boolean }) {
  return marketingGranted ? <LinkedInInsightScript partnerId={partnerId} /> : null;
}

function ConsentGatedProvider({
  resolved,
  analyticsGranted,
  marketingGranted,
}: {
  resolved: ResolvedAnalytics;
  analyticsGranted: boolean;
  marketingGranted: boolean;
}) {
  switch (resolved.provider) {
    case 'ga4':
      return <ConsentModeGa4 trackingId={resolved.trackingId} />;
    case 'posthog':
      return (
        <ConsentGatedPostHog
          projectToken={resolved.projectToken}
          apiHost={resolved.apiHost}
          analyticsGranted={analyticsGranted}
        />
      );
    case 'plausible':
      return analyticsGranted ? (
        <Script defer data-domain={resolved.domain} src={resolved.src} strategy="afterInteractive" />
      ) : null;
    case 'custom':
      // Custom scripts may set advertising cookies, so they wait for marketing consent.
      return marketingGranted ? <Script src={resolved.src} strategy="afterInteractive" /> : null;
  }
}

function ConsentGatedTags({
  resolved,
  tags,
  consent,
}: {
  resolved: ResolvedAnalytics | null;
  tags: MarketingTags;
  consent: CookieConsentConfig;
}) {
  const stored = useStoredConsent(consent.consentVersion);
  const analyticsGranted = stored?.analytics === true;
  const marketingGranted = stored?.marketing === true;
  const usesGoogleConsent = resolved?.provider === 'ga4' || tags.gtmContainerId !== null;

  // Order matters: inline scripts run in render order, so consent defaults stay first.
  return (
    <>
      {usesGoogleConsent ? <GoogleConsentMode consentVersion={consent.consentVersion} /> : null}
      {tags.gtmContainerId ? <GtmScript containerId={tags.gtmContainerId} /> : null}
      {resolved ? (
        <ConsentGatedProvider
          resolved={resolved}
          analyticsGranted={analyticsGranted}
          marketingGranted={marketingGranted}
        />
      ) : null}
      {tags.metaPixelId ? (
        <ConsentGatedMetaPixel pixelId={tags.metaPixelId} marketingGranted={marketingGranted} />
      ) : null}
      {tags.linkedInPartnerId ? (
        <ConsentGatedLinkedIn partnerId={tags.linkedInPartnerId} marketingGranted={marketingGranted} />
      ) : null}
    </>
  );
}

function UngatedProvider({ resolved }: { resolved: ResolvedAnalytics }) {
  switch (resolved.provider) {
    case 'ga4':
      return (
        <>
          <GtagLoader trackingId={resolved.trackingId} />
          <Script id="nobs-ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${serializeInlineString(resolved.trackingId)});`}
          </Script>
        </>
      );
    case 'plausible':
      return <Script defer data-domain={resolved.domain} src={resolved.src} strategy="afterInteractive" />;
    case 'posthog':
      return (
        <Script id="nobs-posthog-init" strategy="afterInteractive">
          {`${POSTHOG_SNIPPET}
posthog.init(${serializeInlineString(resolved.projectToken)}, { api_host: ${serializeInlineString(resolved.apiHost)} });`}
        </Script>
      );
    case 'custom':
      return <Script src={resolved.src} strategy="afterInteractive" />;
  }
}

function UngatedTags({ resolved, tags }: { resolved: ResolvedAnalytics | null; tags: MarketingTags }) {
  return (
    <>
      {tags.gtmContainerId ? <GtmScript containerId={tags.gtmContainerId} /> : null}
      {resolved ? <UngatedProvider resolved={resolved} /> : null}
      {tags.metaPixelId ? <MetaPixelScript pixelId={tags.metaPixelId} /> : null}
      {tags.linkedInPartnerId ? <LinkedInInsightScript partnerId={tags.linkedInPartnerId} /> : null}
    </>
  );
}

/**
 * Injects the configured analytics provider and marketing tags. When cookie consent is enabled,
 * tags are gated on the visitor's stored choice and react to `nobs:consent-change` without a
 * reload; otherwise scripts load unconditionally (the pre-consent behaviour). GTM itself always
 * loads, under Consent Mode, so tags configured inside it must use GTM's consent checks.
 */
export function AnalyticsScripts({
  analytics,
  cookieConsent,
}: {
  analytics?: AnalyticsConfig | null;
  cookieConsent?: LayoutDeliveryPayload['site']['cookieConsent'] | null;
}) {
  if (!analytics?.enabled) return null;

  const resolved = resolveAnalytics(analytics);
  const tags = resolveMarketingTags(analytics);

  if (cookieConsent?.enabled) {
    return <ConsentGatedTags resolved={resolved} tags={tags} consent={cookieConsent} />;
  }
  return <UngatedTags resolved={resolved} tags={tags} />;
}
