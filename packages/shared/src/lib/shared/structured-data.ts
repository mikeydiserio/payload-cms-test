import { z } from 'zod';
// Type-only: layout.ts and settings.ts import values from this file, so a value import back would be a cycle.
import type { LayoutBlockNode, LayoutDeliveryPayload, PageBreadcrumbs, SeoMetadata } from './layout';
import {
  isSafeAssetUrl,
  isSafeHref,
  safeHttpUrlSchema,
  safeOptionalAssetUrlSchema,
  safeOptionalHttpUrlSchema,
} from './url';

const text = (max: number) => z.string().trim().max(max);

const postalAddressSchema = z.object({
  streetAddress: text(200).default(''),
  addressLocality: text(120).default(''),
  addressRegion: text(120).default(''),
  postalCode: text(20).default(''),
  addressCountry: text(60).default(''),
}).strict();
export type StructuredDataAddress = z.infer<typeof postalAddressSchema>;

const geoSchema = z.object({
  latitude: z.number().min(-90).max(90).nullable().default(null),
  longitude: z.number().min(-180).max(180).nullable().default(null),
}).strict();
export type StructuredDataGeo = z.infer<typeof geoSchema>;

const openingHoursSchema = z.array(text(80).min(1)).max(14);

const organizationSchema = z.object({
  enabled: z.boolean().default(false),
  type: z.enum(['Organization', 'LocalBusiness']).default('Organization'),
  name: text(160).default(''),
  legalName: text(160).default(''),
  url: safeOptionalHttpUrlSchema.default(''),
  logoUrl: safeOptionalAssetUrlSchema.default(''),
  sameAs: z.array(safeHttpUrlSchema).max(20).default([]),
  contactPoint: z.object({
    telephone: text(60).default(''),
    email: text(160).default(''),
    contactType: text(80).default(''),
  }).strict().prefault({}),
  address: postalAddressSchema.prefault({}),
  geo: geoSchema.prefault({}),
  openingHours: openingHoursSchema.default([]),
  priceRange: text(40).default(''),
}).strict();

const siteBreadcrumbsSchema = z.object({ autoEnabled: z.boolean().default(false) }).strict();

export const siteStructuredDataFields = z.object({
  organization: organizationSchema,
  breadcrumbs: siteBreadcrumbsSchema,
}).strict();
export const siteStructuredDataSettingsSchema = siteStructuredDataFields.extend({
  organization: organizationSchema.prefault({}),
  breadcrumbs: siteBreadcrumbsSchema.prefault({}),
});
export type SiteStructuredDataSettings = z.infer<typeof siteStructuredDataSettingsSchema>;

// Text fields may be empty so an unfinished preset never blocks saving a page.
// Incomplete entries are left out of the published JSON-LD and reported by the SEO checks.
const articlePresetSchema = z.object({
  type: z.literal('Article'),
  headline: text(200).optional(),
  description: text(320).optional(),
  imageUrl: text(2048).optional(),
  authorName: text(160).optional(),
  datePublished: z
    .string()
    .max(40)
    .regex(/^(\d{4}-\d{2}-\d{2}(T[\d:.+Z-]*)?)?$/, 'Use a YYYY-MM-DD date')
    .optional(),
});

const faqPresetSchema = z.object({
  type: z.literal('FAQPage'),
  items: z.array(z.object({ question: text(300), answer: text(3000) })).min(1).max(50),
});

const breadcrumbListPresetSchema = z.object({
  type: z.literal('BreadcrumbList'),
  mode: z.enum(['auto', 'manual']),
  // Page URLs are checked when the graph is built, so a half-typed one never blocks a save.
  items: z.array(z.object({ name: text(160), url: text(2048) })).max(20).default([]),
});

const localBusinessPresetSchema = z.object({
  type: z.literal('LocalBusiness'),
  name: text(160).optional(),
  url: text(2048).optional(),
  imageUrl: text(2048).optional(),
  telephone: text(60).optional(),
  email: text(160).optional(),
  priceRange: text(40).optional(),
  address: postalAddressSchema.optional(),
  geo: geoSchema.optional(),
  openingHours: openingHoursSchema.optional(),
});

const structuredDataPresetSchema = z.discriminatedUnion('type', [
  articlePresetSchema,
  faqPresetSchema,
  breadcrumbListPresetSchema,
  localBusinessPresetSchema,
]);
export type StructuredDataPreset = z.infer<typeof structuredDataPresetSchema>;
export type StructuredDataPresetType = StructuredDataPreset['type'];

export const pageStructuredDataSchema = z.strictObject({
  presets: z.array(structuredDataPresetSchema).max(10),
});
export type PageStructuredData = z.infer<typeof pageStructuredDataSchema>;

/** Drops structured data that does not match the preset format (free-form values from older releases). */
export function sanitizeSeoStructuredData({ structuredData, ...seo }: SeoMetadata): SeoMetadata {
  const parsed = pageStructuredDataSchema.safeParse(structuredData);
  return parsed.success ? { ...seo, structuredData: parsed.data } : seo;
}

export interface JsonLdNode {
  '@type': string;
  '@id'?: string;
  [property: string]: unknown;
}

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': JsonLdNode[];
}

type DeliveryRoute = LayoutDeliveryPayload['route'];

function compact(fields: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(fields).filter(
      ([, value]) =>
        value !== undefined && value !== null && value !== '' && !(Array.isArray(value) && value.length === 0)
    )
  );
}

/** A nested typed object, or nothing when it would carry only its `@type`. */
function typed(type: string, fields: Record<string, unknown>) {
  const values = compact(fields);
  return Object.keys(values).length > 0 ? { '@type': type, ...values } : undefined;
}

function absoluteUrl(value: string | null | undefined, base: string): string | undefined {
  if (!value || !isSafeAssetUrl(value)) return undefined;
  try {
    return new URL(value.trim(), `${base}/`).href;
  } catch {
    return undefined;
  }
}

function findPreset<T extends StructuredDataPresetType>(
  presets: StructuredDataPreset[],
  type: T
): Extract<StructuredDataPreset, { type: T }> | undefined {
  return presets.find((preset): preset is Extract<StructuredDataPreset, { type: T }> => preset.type === type);
}

function buildOrganizationNode({
  settings,
  override,
  siteName,
  siteLogoUrl,
  base,
  id = `${base}#organization`,
}: {
  id?: string;
  settings: SiteStructuredDataSettings['organization'];
  override: Extract<StructuredDataPreset, { type: 'LocalBusiness' }> | undefined;
  siteName: string;
  siteLogoUrl: string | undefined;
  base: string;
}): JsonLdNode | undefined {
  if (!settings.enabled && !override) return undefined;
  // A disabled organisation contributes nothing; a page override then stands on its own.
  const source = settings.enabled ? settings : organizationSchema.parse({});
  const type = override ? 'LocalBusiness' : source.type;
  const isLocalBusiness = type === 'LocalBusiness';
  const telephone = override?.telephone || source.contactPoint.telephone;
  const email = override?.email || source.contactPoint.email;
  // A page that states its own address is a different location, so site coordinates do not apply.
  const ownAddress = Object.values(override?.address ?? {}).some(Boolean) ? override?.address : undefined;
  const ownGeo = override?.geo?.latitude != null && override.geo.longitude != null ? override.geo : undefined;
  const geo = ownGeo ?? (ownAddress ? undefined : source.geo);

  return {
    '@type': type,
    '@id': id,
    ...compact({
      name: override?.name || source.name || siteName,
      legalName: source.legalName,
      url: absoluteUrl(override?.url, base) || source.url || base,
      logo: absoluteUrl(source.logoUrl || siteLogoUrl, base),
      image: isLocalBusiness ? absoluteUrl(override?.imageUrl || source.logoUrl || siteLogoUrl, base) : undefined,
      sameAs: source.sameAs,
      contactPoint:
        telephone || email
          ? typed('ContactPoint', { telephone, email, contactType: source.contactPoint.contactType })
          : undefined,
      address: typed('PostalAddress', ownAddress ?? source.address),
      ...(isLocalBusiness
        ? {
            telephone,
            email,
            geo:
              geo?.latitude != null && geo.longitude != null
                ? typed('GeoCoordinates', { latitude: geo.latitude, longitude: geo.longitude })
                : undefined,
            openingHours: override?.openingHours?.length ? override.openingHours : source.openingHours,
            priceRange: override?.priceRange || source.priceRange,
          }
        : {}),
    }),
  };
}

function findBreadcrumbBlock(slots: Record<string, LayoutBlockNode[]>): PageBreadcrumbs | undefined {
  for (const blocks of Object.values(slots)) {
    for (const block of blocks) {
      if (block.component === 'breadcrumbs') return { ...(block.props as Partial<PageBreadcrumbs>), enabled: true };
      const nested = block.children ? findBreadcrumbBlock(block.children) : undefined;
      if (nested) return nested;
    }
  }
  return undefined;
}

function humanizeSegment(segment: string): string {
  const words = segment.replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Mirrors the visible breadcrumb trail when the page shows one, otherwise follows the URL path. */
function autoBreadcrumbItems(route: DeliveryRoute, navigation: LayoutDeliveryPayload['site']['navigation']) {
  const routePath = route.routePath.replace(/\/+$/, '');
  if (!routePath) return [];
  const visible = route.breadcrumbs ?? findBreadcrumbBlock(route.placeholders);

  if (!visible?.enabled) {
    const segments = routePath.split('/').filter(Boolean);
    const parents = segments.slice(0, -1).map((segment, index) => ({
      name: humanizeSegment(segment),
      url: `/${segments.slice(0, index + 1).join('/')}`,
    }));
    return [{ name: 'Home', url: '/' }, ...parents, { name: route.title, url: routePath }];
  }

  const ancestors = new Map<string, { name: string; url: string }>();
  for (const { label, href } of navigation) {
    if (!href.startsWith('/') || !isSafeHref(href)) continue;
    const [pathname = ''] = href.split(/[?#]/, 1);
    const path = pathname.replace(/\/+$/, '');
    if (path && routePath.startsWith(`${path}/`)) ancestors.set(path, { name: label, url: href });
  }
  const parents = visible.parentLabel
    ? [{ name: visible.parentLabel, url: visible.parentHref ?? '' }]
    : [...ancestors.entries()].sort(([a], [b]) => a.length - b.length).map(([, item]) => item);

  return [
    { name: visible.homeLabel || 'Home', url: '/' },
    ...parents,
    { name: visible.currentLabel || route.title, url: routePath },
  ];
}

export function buildJsonLdGraph({
  payload,
  siteUrl,
  site,
}: {
  payload: Pick<LayoutDeliveryPayload, 'route' | 'site'>;
  siteUrl: string;
  /** Site-wide structured data settings. Defaults to the ones carried by the payload. */
  site?: SiteStructuredDataSettings;
}): JsonLdGraph {
  const { route } = payload;
  const base = siteUrl.replace(/\/+$/, '');
  const parsedSettings = siteStructuredDataSettingsSchema.safeParse(site ?? payload.site.structuredData ?? {});
  const settings = parsedSettings.success ? parsedSettings.data : siteStructuredDataSettingsSchema.parse({});
  const parsedPage = pageStructuredDataSchema.safeParse(route.seo.structuredData);
  const presets = parsedPage.success ? parsedPage.data.presets : [];
  const pageUrl = route.seo.canonicalUrl || `${base}${route.routePath}`;
  const graph: JsonLdNode[] = [];

  const shared = {
    settings: settings.organization,
    siteName: payload.site.name,
    siteLogoUrl: payload.site.logoUrl,
    base,
  };
  const siteOrganization = buildOrganizationNode({ ...shared, override: undefined });
  if (siteOrganization) graph.push(siteOrganization);

  // A page's own business is a separate entity and must not redefine the site organisation.
  const override = findPreset(presets, 'LocalBusiness');
  const localBusiness = override
    ? buildOrganizationNode({ ...shared, override, id: `${pageUrl}#localbusiness` })
    : undefined;
  if (localBusiness) graph.push(localBusiness);
  const organization = siteOrganization ?? localBusiness;

  const article = findPreset(presets, 'Article');
  if (route.type === 'POST' || article) {
    const authorName =
      article?.authorName || (route.author.name === 'Unknown Author' ? '' : route.author.name);
    graph.push({
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      ...compact({
        headline: article?.headline || route.title,
        description: article?.description || route.seo.metaDescription || route.excerpt,
        datePublished: article?.datePublished || route.publishedAt,
        dateModified: route.updatedAt,
        author: authorName ? { '@type': 'Person', name: authorName } : undefined,
        image: absoluteUrl(article?.imageUrl || route.featuredImage?.url || route.seo.ogImageUrl, base),
        publisher: organization ? { '@id': organization['@id'] } : undefined,
        mainEntityOfPage: pageUrl,
      }),
    });
  }

  const breadcrumbs = findPreset(presets, 'BreadcrumbList');
  if (breadcrumbs || settings.breadcrumbs.autoEnabled) {
    const items =
      breadcrumbs?.mode === 'manual' ? breadcrumbs.items : autoBreadcrumbItems(route, payload.site.navigation);
    const named = items.filter((item) => item.name);
    // Search engines require a URL on every crumb except the last, and at least two crumbs.
    const crumbs = named
      .map((item, index) => ({
        name: item.name,
        url: index === named.length - 1 ? absoluteUrl(item.url, base) ?? pageUrl : absoluteUrl(item.url, base),
      }))
      .filter((item) => item.url);
    if (crumbs.length > 1) {
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumbs`,
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      });
    }
  }

  const questions = (findPreset(presets, 'FAQPage')?.items ?? []).filter((item) => item.question && item.answer);
  if (questions.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

const SCRIPT_UNSAFE_ESCAPES: Readonly<Record<string, string>> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029',
};

/** JSON that is safe to place inside an inline `<script>` element. */
export function serializeJsonLd(graph: JsonLdGraph): string {
  return JSON.stringify(graph).replace(/[<>&\u2028\u2029]/g, (char) => SCRIPT_UNSAFE_ESCAPES[char] ?? char);
}
