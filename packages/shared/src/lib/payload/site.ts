import { siteIdentity } from '@/site-identity'
import { cache } from 'react'
import type { PopulateType } from 'payload'
import type { Footer, Header, SiteSetting } from '../../payload-types'
import {
  analyticsSettingsSchema,
  cookieConsentSettingsSchema,
  footerSettingsSchema,
  headerSettingsSchema,
  type AnalyticsSettings,
  type CookieConsentSettings,
  type FooterSettings,
  type GeneralSettings,
  type HeaderSettings,
  type LayoutDeliveryPayload,
  type NavigationItem,
  type NavigationSettings,
  type SeoDefaultsSettings,
  type ThemeSettings,
} from '../shared/index'
import { getPayloadClient } from './client'
import { resolveLinkHref, type LinkValue } from './links'
import { mediaUrl } from './media'

/** Bundled fallback logo, the same file the source site serves. */
export const DEFAULT_LOGO_URL = siteIdentity.logoUrl

export const SITE_URL = (process.env.NEXT_PUBLIC_SERVER_URL || `http://localhost:${siteIdentity.port}`).replace(/\/+$/, '')

/** A footer brand link. The source hard-coded this list; here it comes from the Footer global. */
export interface FooterBrand {
  name: string
  website: string
}

/**
 * The site-wide settings in the same shape the nobs-cms `/api/v1/site` endpoint
 * returned, built from the Header, Footer and Site settings globals. Keeping the
 * shape lets the ported header, footer, search and blog views run unchanged.
 */
export interface SiteLayoutData {
  general: GeneralSettings
  navigation: NavigationSettings
  seoDefaults: SeoDefaultsSettings
  analytics: AnalyticsSettings
  theme?: ThemeSettings
  header?: HeaderSettings
  footer?: FooterSettings & { brands?: FooterBrand[] }
  cookieConsent?: CookieConsentSettings
}

export type DeliverySite = LayoutDeliveryPayload['site'] & { footer?: SiteLayoutData['footer'] }

interface NavRow {
  id?: string | null
  link: LinkValue
  submenu?: NavRow[] | null
  subItems?: NavRow[] | null
}

/** Flattens the nested Header navigation into the source's `{ id, parentId }` list. */
function flattenNav(rows: NavRow[] | null | undefined, parentId?: string): NavigationItem[] {
  return (rows ?? []).flatMap((row, index) => {
    const href = resolveLinkHref(row.link)
    const label = row.link?.label
    if (!href || !label) return []
    const id = row.id || `${parentId ?? 'nav'}-${index}`
    const item: NavigationItem = { id, label, href, openInNewTab: Boolean(row.link.newTab), ...(parentId ? { parentId } : {}) }
    return [item, ...flattenNav(row.submenu ?? row.subItems, id)]
  })
}

function linkItems(rows: Array<{ id?: string | null; link: LinkValue }> | null | undefined, prefix: string) {
  return (rows ?? []).flatMap((row, index) => {
    const href = resolveLinkHref(row.link)
    const label = row.link?.label
    return href && label
      ? [{ id: row.id || `${prefix}-${index}`, label, href, openInNewTab: Boolean(row.link.newTab) }]
      : []
  })
}

const orUndefined = <T,>(value: T | null | undefined): T | undefined => value ?? undefined

export function buildSiteLayout(header: Header, footer: Footer, settings: SiteSetting): SiteLayoutData {
  const logoUrl = mediaUrl(header.logo) ?? DEFAULT_LOGO_URL

  const headerSettings = headerSettingsSchema.parse({
    logoUrl,
    logoAlt: orUndefined(header.logoAlt),
    phoneLabel: orUndefined(header.phoneLabel),
    phoneDisplay: orUndefined(header.phoneDisplay),
    phoneHref: orUndefined(header.phoneHref),
    ctaLabel: orUndefined(header.ctaLabel),
    ctaHref: orUndefined(header.ctaHref),
    ctaOpenInNewTab: header.ctaOpenInNewTab ?? false,
  })

  const footerSettings = footerSettingsSchema.parse({
    logoUrl: mediaUrl(footer.logo) ?? logoUrl,
    address: orUndefined(footer.address),
    phoneDisplay: orUndefined(footer.phoneDisplay),
    phoneHref: orUndefined(footer.phoneHref),
    email: orUndefined(footer.email),
    aboutHeading: orUndefined(footer.aboutHeading),
    aboutLinks: linkItems(footer.aboutLinks as Array<{ id?: string | null; link: LinkValue }>, 'about'),
    socialHeading: orUndefined(footer.socialHeading),
    socialLinks: (footer.socialLinks ?? []).flatMap((item, index) =>
      item.href ? [{ id: item.id || `social-${index}`, label: item.label, mark: item.mark, href: item.href }] : [],
    ),
    acknowledgementText: footer.acknowledgementText ?? '',
    showBrands: footer.showBrands ?? true,
    copyrightText: footer.copyrightText ?? '',
  })

  const theme = settings.theme
  return {
    general: {
      siteName: settings.siteName || 'IntoWork Australia',
      tagline: settings.tagline ?? '',
      siteUrl: SITE_URL,
      logoUrl,
      robotsDisallowAll: settings.robotsDisallowAll ?? false,
    },
    navigation: {
      primary: flattenNav(header.navItems as NavRow[] | null | undefined),
      footer: linkItems(footer.bottomLinks as Array<{ id?: string | null; link: LinkValue }>, 'foot'),
    },
    seoDefaults: {
      titleTemplate: settings.titleTemplate || '%s',
      defaultDescription: settings.defaultDescription ?? '',
      defaultOgImage: mediaUrl(settings.defaultOgImage) ?? '',
    },
    analytics: analyticsSettingsSchema.parse({
      enabled: settings.analytics?.enabled ?? false,
      provider: settings.analytics?.provider ?? 'none',
      trackingId: settings.analytics?.trackingId ?? '',
      scriptUrl: settings.analytics?.scriptUrl ?? '',
      gtmContainerId: settings.analytics?.gtmContainerId ?? '',
      metaPixelId: settings.analytics?.metaPixelId ?? '',
      linkedInPartnerId: settings.analytics?.linkedInPartnerId ?? '',
    }),
    theme: {
      primaryColor: theme?.primaryColor || '#18181b',
      accentColor: theme?.accentColor || '#126657',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      borderRadius: 'md',
    },
    header: headerSettings,
    footer: {
      ...footerSettings,
      brands: (footer.brands ?? []).flatMap((brand) => (brand.href ? [{ name: brand.name, website: brand.href }] : [])),
    },
    cookieConsent: cookieConsentSettingsSchema.parse(
      Object.fromEntries(Object.entries(settings.cookieConsent ?? {}).filter(([, value]) => value !== null && value !== undefined)),
    ),
  }
}

const siteLinkFields: PopulateType = {
  pages: { path: true },
  posts: { slug: true },
  media: { url: true, externalUrl: true },
}

export const loadSiteLayout = cache(async (): Promise<SiteLayoutData> => {
  const payload = await getPayloadClient()
  const [header, footer, settings] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 1, populate: siteLinkFields }),
    payload.findGlobal({ slug: 'footer', depth: 1, populate: siteLinkFields }),
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
  ])
  return buildSiteLayout(header, footer, settings)
})

/** Source backend's conversion of site settings into the layout payload's `site` object. */
export function toDeliverySite(site: SiteLayoutData): DeliverySite {
  return {
    name: site.general.siteName,
    tagline: site.general.tagline,
    logoUrl: site.general.logoUrl,
    navigation: site.navigation.primary,
    footerLinks: site.navigation.footer.map(({ id, label, href }) => ({ id, label, href })),
    analytics: site.analytics,
    seoDefaults: site.seoDefaults,
    theme: site.theme,
    header: site.header,
    footer: site.footer,
    cookieConsent: site.cookieConsent,
    siteUrl: site.general.siteUrl,
  }
}
