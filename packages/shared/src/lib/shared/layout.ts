import { z } from 'zod';
import { directoryFeedBlockPropsSchema } from './integrations';
import { isMarketingBlock, marketingBlockSchemas, navigationTilesSchema, sliderSlideComponents } from './marketing-blocks';
import { layoutColumnPresets } from './page-editor-blocks';
import { cookieConsentSettingsSchema, footerSettingsSchema, headerSettingsSchema, themeSettingsSchema } from './settings';
import { pageStructuredDataSchema, siteStructuredDataSettingsSchema } from './structured-data';
import { safeOptionalAssetUrlSchema, safeOptionalHrefSchema, safeOptionalHttpUrlSchema } from './url';

export const layoutBlockTypeSchema = z.enum([
  'hero',
  'breadcrumbs',
  'heroBanner',
  'bigHeroBanner',
  'informationTile',
  'navigationTiles',
  'valueWheel',
  'contentFeature',
  'basicTiles',
  'mediaTiles',
  'slider',
  'realStoriesSlider',
  'brandTile',
  'brandStatement',
  'impactBanner',
  'eventGallery',
  'profileGrid',
  'richText',
  'image',
  'cta',
  'form',
  'features',
  'blogList',
  'DirectoryFeed',
  'columns',
  'grid',
  'html',
]);
export type LayoutBlockType = z.infer<typeof layoutBlockTypeSchema>;

export const blockSpacingScaleSchema = z.enum(['default', 'none', 'sm', 'md', 'lg', 'xl']);
export type BlockSpacingScale = z.infer<typeof blockSpacingScaleSchema>;

export const blockPresentationSchema = z.object({
  variant: z.enum(['default', 'tinted', 'compact']).optional(),
  customId: z
    .string()
    .max(80)
    .regex(/^[A-Za-z0-9_-]*$/, 'HTML ID may only contain letters, numbers, hyphens, and underscores')
    .optional(),
  customClassName: z
    .string()
    .max(160)
    .regex(/^[A-Za-z0-9_ -]*$/, 'CSS class names may only contain letters, numbers, spaces, hyphens, and underscores')
    .optional(),
  textAlign: z.enum(['default', 'left', 'center', 'right']).optional(),
  contentWidth: z.enum(['default', 'narrow', 'normal', 'wide', 'full']).optional(),
  textColor: z.string().max(40).optional(),
  backgroundColor: z.string().max(40).optional(),
  backgroundGradient: z.string().max(300).optional(),
  paddingTop: blockSpacingScaleSchema.optional(),
  paddingBottom: blockSpacingScaleSchema.optional(),
  paddingX: z.enum(['default', 'none', 'sm', 'md', 'lg']).optional(),
  marginTop: blockSpacingScaleSchema.optional(),
  marginBottom: blockSpacingScaleSchema.optional(),
  borderRadius: z.enum(['default', 'none', 'sm', 'md', 'lg', 'xl']).optional(),
  hideOnMobile: z.boolean().optional(),
  hideOnTablet: z.boolean().optional(),
  hideOnDesktop: z.boolean().optional(),
  ariaLabel: z.string().max(160).optional(),
});
export type BlockPresentationSettings = z.infer<typeof blockPresentationSchema>;

export interface LayoutBlockNode {
  id: string;
  component: string;
  props: Record<string, unknown>;
  children?: Record<string, LayoutBlockNode[]>;
  presentation?: BlockPresentationSettings;
}

export const MAX_LAYOUT_DEPTH = 8;
export const MAX_LAYOUT_NODES = 250;

const optionalText = z.string().optional();
const optionalHref = safeOptionalHrefSchema.optional();
const optionalGridSize = z.number().int().min(1).max(12).optional();
const coreBlockProps: Readonly<Partial<Record<string, z.ZodType>>> = {
  hero: z.strictObject({
    eyebrow: optionalText,
    heading: optionalText,
    subheading: optionalText,
    primaryCtaLabel: optionalText,
    primaryCtaHref: optionalHref,
    secondaryCtaLabel: optionalText,
    secondaryCtaHref: optionalHref,
  }),
  richText: z.strictObject({ html: optionalText }),
  image: z.strictObject({ url: safeOptionalAssetUrlSchema.optional(), alt: optionalText, caption: optionalText }),
  cta: z.strictObject({ heading: optionalText, description: optionalText, buttonLabel: optionalText, buttonHref: optionalHref }),
  form: z.strictObject({ formSlug: z.string().max(120).regex(/^[a-z0-9-]*$/).optional(), heading: optionalText }),
  features: z.strictObject({
    heading: optionalText,
    items: z.array(z.strictObject({ title: optionalText, description: optionalText })).optional(),
  }),
  blogList: z.strictObject({ heading: optionalText, limit: z.number().int().min(1).optional() }),
  DirectoryFeed: directoryFeedBlockPropsSchema,
  columns: z.strictObject({ layout: z.enum(Object.keys(layoutColumnPresets)).optional() }),
  grid: z.strictObject({ gridRows: optionalGridSize, gridColumns: optionalGridSize }),
  slider: marketingBlockSchemas.slider.strict(),
};

function validateBlockProps(block: LayoutBlockNode, context: z.RefinementCtx) {
  const schema = Object.hasOwn(coreBlockProps, block.component) ? coreBlockProps[block.component]
    : block.component === 'navigationTiles' ? navigationTilesSchema
    : block.component === 'newsCards' ? marketingBlockSchemas.basicTiles
    : isMarketingBlock(block.component) ? marketingBlockSchemas[block.component] : undefined;
  if (block.component === 'slider') {
    const slides = block.children?.slides ?? [];
    slides.forEach((slide, index) => {
      if (!sliderSlideComponents.some((component) => component === slide.component)) {
        context.addIssue({ code: 'custom', message: 'This block cannot be used as a slide.', path: ['children', 'slides', index, 'component'] });
      }
    });
  }
  const result = schema?.safeParse(block.props);
  for (const issue of result?.error?.issues ?? []) {
    context.addIssue({ ...issue, path: ['props', ...issue.path] });
  }
}

function buildLayoutBlockNodeSchema(depth: number): z.ZodType<LayoutBlockNode> {
  const childList = depth < MAX_LAYOUT_DEPTH
    ? z.array(buildLayoutBlockNodeSchema(depth + 1))
    : z.tuple([]);
  return z.object({
    id: z.string().min(1),
    component: z.string().min(1),
    props: z.record(z.string(), z.unknown()).default({}),
    children: z.record(z.string(), childList).optional(),
    presentation: blockPresentationSchema.optional(),
  }).superRefine(validateBlockProps);
}

export const layoutBlockNodeSchema = buildLayoutBlockNodeSchema(1);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Bound the raw tree before Zod walks or validates props on every node. Zod reports malformed shapes.
function validateLayoutTreeBounds(placeholders: unknown): boolean {
  let nodeCount = 0;

  function walk(slots: unknown, depth: number): boolean {
    if (!isRecord(slots)) return true;
    for (const nodes of Object.values(slots)) {
      if (!Array.isArray(nodes) || nodes.length === 0) continue;
      nodeCount += nodes.length;
      if (depth > MAX_LAYOUT_DEPTH || nodeCount > MAX_LAYOUT_NODES) return false;
      for (const node of nodes) {
        if (isRecord(node) && !walk(node.children, depth + 1)) return false;
      }
    }
    return true;
  }

  return walk(placeholders, 1);
}

const layoutPlaceholdersSchema = z.unknown().refine(
  validateLayoutTreeBounds,
  `Layout exceeds maximum nesting depth (${MAX_LAYOUT_DEPTH}) or node count (${MAX_LAYOUT_NODES})`
).pipe(z.record(z.string(), z.array(layoutBlockNodeSchema)));

export const pageLayoutVariantSchema = z.enum(['default', 'blog', 'landing', 'blank']);
export type PageLayoutVariant = z.infer<typeof pageLayoutVariantSchema>;

const pageBreadcrumbsSchema = marketingBlockSchemas.breadcrumbs.extend({ enabled: z.boolean() });
export type PageBreadcrumbs = z.infer<typeof pageBreadcrumbsSchema>;

export function resolvePageBreadcrumbs({
  breadcrumbs,
  placeholders,
}: {
  breadcrumbs?: PageBreadcrumbs;
  placeholders: Record<string, LayoutBlockNode[]>;
}) {
  let setting = breadcrumbs;

  function removeBreadcrumbBlocks(blocks: LayoutBlockNode[]): LayoutBlockNode[] {
    return blocks.flatMap((block) => {
      if (block.component === 'breadcrumbs') {
        const legacy = marketingBlockSchemas.breadcrumbs.safeParse(block.props);
        setting ??= { ...legacy.data, enabled: true };
        return [];
      }
      return [block.children ? { ...block, children: cleanPlaceholders(block.children) } : block];
    });
  }

  function cleanPlaceholders(slots: Record<string, LayoutBlockNode[]>) {
    return Object.fromEntries(Object.entries(slots).map(([slot, blocks]) => [slot, removeBreadcrumbBlocks(blocks)]));
  }

  const clean = cleanPlaceholders(placeholders);
  return { breadcrumbs: setting, placeholders: clean };
}

export const contentLayoutDocumentSchema = z.object({
  version: z.literal(1).default(1),
  layout: pageLayoutVariantSchema.default('default'),
  breadcrumbs: pageBreadcrumbsSchema.optional(),
  placeholders: layoutPlaceholdersSchema.default({ main: [] }),
  richText: z.record(z.string(), z.unknown()).optional(),
});
export type ContentLayoutDocument = z.infer<typeof contentLayoutDocumentSchema>;

export const seoMetadataSchema = z.object({
  metaTitle: z.string().max(160).optional(),
  metaDescription: z.string().max(320).optional(),
  ogTitle: z.string().max(160).optional(),
  ogDescription: z.string().max(320).optional(),
  ogImageUrl: safeOptionalAssetUrlSchema.optional(),
  canonicalUrl: safeOptionalHttpUrlSchema.optional(),
  noIndex: z.boolean().optional(),
  structuredData: pageStructuredDataSchema.optional(),
});
export type SeoMetadata = z.infer<typeof seoMetadataSchema>;

export const layoutDeliveryPayloadSchema = z.object({
  mode: z.enum(['live', 'preview']),
  generatedAt: z.string(),
  site: z.object({
    name: z.string(),
    tagline: z.string().optional(),
    logoUrl: z.string().optional(),
    navigation: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        href: z.string(),
        openInNewTab: z.boolean().optional(),
        parentId: z.string().optional(),
      })
    ),
    footerLinks: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
          href: z.string(),
        })
      )
      .default([]),
    analytics: z.object({
      enabled: z.boolean(),
      provider: z.enum(['none', 'ga4', 'plausible', 'posthog', 'custom']),
      trackingId: z.string().optional(),
      scriptUrl: z.string().optional(),
      gtmContainerId: z.string().optional(),
      metaPixelId: z.string().optional(),
      linkedInPartnerId: z.string().optional(),
    }),
    seoDefaults: z.object({
      titleTemplate: z.string(),
      defaultDescription: z.string(),
      defaultOgImage: z.string().optional(),
    }),
    theme: themeSettingsSchema.optional(),
    header: headerSettingsSchema.optional(),
    footer: footerSettingsSchema.optional(),
    cookieConsent: cookieConsentSettingsSchema.optional(),
    siteUrl: z.string().optional(),
    structuredData: siteStructuredDataSettingsSchema.optional(),
  }),
  route: z.object({
    id: z.string(),
    type: z.enum(['PAGE', 'POST', 'CUSTOM']),
    customTypeKey: z.string().nullable().optional(),
    slug: z.string(),
    routePath: z.string(),
    title: z.string(),
    excerpt: z.string().nullable().optional(),
    status: z.enum(['DRAFT', 'IN_REVIEW', 'SCHEDULED', 'PUBLISHED', 'ARCHIVED']),
    versionNumber: z.number().int(),
    publishedAt: z.string().nullable().optional(),
    scheduledAt: z.string().nullable().optional(),
    updatedAt: z.string(),
    featuredImage: z
      .object({
        url: z.string(),
        altText: z.string(),
        width: z.number().nullable().optional(),
        height: z.number().nullable().optional(),
      })
      .nullable()
      .optional(),
    author: z.object({
      id: z.string(),
      name: z.string(),
      image: z.string().nullable().optional(),
      bio: z.string().nullable().optional(),
    }),
    taxonomies: z.array(
      z.object({
        id: z.string(),
        kind: z.enum(['CATEGORY', 'TAG']),
        name: z.string(),
        slug: z.string(),
      })
    ),
    seo: seoMetadataSchema,
    layout: pageLayoutVariantSchema,
    breadcrumbs: pageBreadcrumbsSchema.optional(),
    placeholders: layoutPlaceholdersSchema,
    richText: z.record(z.string(), z.unknown()).optional(),
  }),
});

export type LayoutDeliveryPayload = z.infer<typeof layoutDeliveryPayloadSchema>;
