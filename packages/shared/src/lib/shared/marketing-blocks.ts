import { z } from 'zod';
import type { LayoutBlockNode } from './layout';
import { safeOptionalAssetUrlSchema, safeOptionalHrefSchema } from './url';

const field = (label: string) => z.string().optional().describe(label);
const enableAnimationField = () => z.boolean().optional().describe('Enable Animation');

export const MAX_BASIC_TILES = 6;
export const mediaTileIcons = {
  article: 'Article',
  announcement: 'Announcement',
  video: 'Video',
  none: 'No icon',
} as const;
export const sliderSlideComponents = ['brandTile', 'informationTile', 'valueWheel'] as const;
export const animatedComponents = [
  'bigHeroBanner',
  'navigationTiles',
  'valueWheel',
  'contentFeature',
  'basicTiles',
  'slider',
  'mediaTiles',
  'realStoriesSlider',
] as const;

export type AnimatedComponentType = (typeof animatedComponents)[number];

export function isAnimatedComponent(component: string): component is AnimatedComponentType {
  return (animatedComponents as readonly string[]).includes(component);
}

// Field descriptions are also the labels in the CMS editor and GEL.
export const marketingBlockSchemas = {
  breadcrumbs: z.object({
    homeLabel: field('Home label'),
    parentLabel: field('Parent page label'),
    parentHref: safeOptionalHrefSchema.optional().describe('Parent page URL'),
    currentLabel: field('Current page label'),
  }),
  heroBanner: z.object({
    eyebrow: field('Eyebrow'),
    heading: field('Heading'),
    description: field('Description'),
    backgroundMode: z.enum(['colour', 'image', 'video']).optional().describe('Banner background'),
    imageUrl: safeOptionalAssetUrlSchema.optional().describe('Background image URL'),
    videoUrl: safeOptionalAssetUrlSchema.optional().describe('Background video URL'),
    fallbackImageUrl: safeOptionalAssetUrlSchema.optional().describe('Video fallback image URL'),
    backgroundColor: field('Background colour (CSS colour)'),
    contentAlignment: z.enum(['left', 'center', 'right']).optional().describe('Content alignment'),
    backgroundGradient: field('Background gradient (CSS gradient)'),
    ctaLabel: field('Button label'),
    ctaHref: safeOptionalHrefSchema.optional().describe('Button URL'),
  }),
  bigHeroBanner: z.object({
    heading: field('Heading'),
    description: field('Description'),
    imageUrl: safeOptionalAssetUrlSchema.optional().describe('Image URL'),
    imageAlt: field('Image alternative text'),
    ctaLabel: field('Button label'),
    ctaHref: safeOptionalHrefSchema.optional().describe('Button URL'),
    enableAnimation: enableAnimationField(),
  }),
  slider: z.object({
    heading: field('Heading (optional)'),
    loop: z.boolean().optional().describe('Loop from last to first'),
    previousLabel: field('Previous button label (optional)'),
    nextLabel: field('Next button label (optional)'),
    enableAnimation: enableAnimationField(),
  }),
  realStoriesSlider: z.object({
    heading: field('Section label'),
    stories: z.array(z.object({
      quote: z.string(),
      name: z.string(),
      role: field('Role or organisation'),
      imageUrl: safeOptionalAssetUrlSchema.optional().describe('Portrait URL'),
      imageAlt: field('Portrait alternative text'),
    })),
    enableAnimation: enableAnimationField(),
    autoScroll: z.boolean().optional().describe('Enable auto-scrolling'),
  }),
  brandTile: z.object({
    name: field('Brand name'),
    logoUrl: safeOptionalAssetUrlSchema.optional().describe('Logo URL'),
    description: field('Description'),
    ctaLabel: field('Link label'),
    ctaHref: safeOptionalHrefSchema.optional().describe('Link destination URL'),
  }),
  mediaTiles: z.object({
    heading: field('Heading'),
    showSearchBar: z.boolean().optional().describe('Show search & filter bar placeholder'),
    items: z.array(z.object({
      icon: z.enum(['article', 'announcement', 'video', 'none']).optional(),
      title: z.string(),
      description: z.string(),
      backgroundColor: field('Background colour'),
      href: safeOptionalHrefSchema.optional().describe('Article URL'),
    })),
    enableAnimation: enableAnimationField(),
  }),
  basicTiles: z.object({
    items: z.array(z.object({
      imageUrl: safeOptionalAssetUrlSchema.optional().describe('Image URL'),
      imageAlt: field('Image alternative text'),
      href: safeOptionalHrefSchema.optional().describe('Link URL'),
      heading: z.string(),
      description: z.string(),
    })).max(MAX_BASIC_TILES),
    ctaLabel: field('CTA label'),
    ctaHref: safeOptionalHrefSchema.optional().describe('CTA destination URL'),
    enableAnimation: enableAnimationField(),
  }),
  contentFeature: z.object({
    badge: field('Pill label'),
    heading: field('Title'),
    description: field('Description'),
    ctaLabel: field('CTA label'),
    ctaHref: safeOptionalHrefSchema.optional().describe('CTA destination URL'),
    imageUrl: safeOptionalAssetUrlSchema.optional().describe('Feature image URL'),
    imageAlt: field('Image alternative text'),
    videoUrl: safeOptionalAssetUrlSchema.optional().describe('Feature video URL'),
    captionsUrl: safeOptionalAssetUrlSchema.optional().describe('English video captions URL (WebVTT)'),
    textSide: z.enum(['left', 'right']).optional().describe('Text position'),
    enableAnimation: enableAnimationField(),
  }),
  valueWheel: z.object({
    value: field('Text inside the circle'),
    caption: field('Text below the circle'),
    circleColor: field('Circle colour (CSS colour)'),
    appearance: z.enum(['outline', 'filled']).optional().describe('Circle style'),
    enableAnimation: enableAnimationField(),
  }),
  informationTile: z.object({
    heading: field('Title'),
    description: field('Description'),
    imageUrl: safeOptionalAssetUrlSchema.optional().describe('Image URL'),
    imageAlt: field('Image alternative text'),
    ctaLabel: field('Link label'),
    ctaHref: safeOptionalHrefSchema.optional().describe('Link URL'),
  }),
  brandStatement: z.object({
    logoUrl: safeOptionalAssetUrlSchema.optional().describe('Logo URL'),
    logoAlt: field('Logo alternative text'),
    heading: field('Heading (optional)'),
    statement: field('Lead statement'),
    italic: z.boolean().optional().describe('Italicise statement'),
    showAccentGraphic: z.boolean().optional().describe('Show decorative arc graphic'),
  }),
  impactBanner: z.object({
    heading: field('Heading'),
    description: field('Description'),
    backgroundImageUrl: safeOptionalAssetUrlSchema.optional().describe('Background image URL'),
    overlayColor: field('Overlay colour (CSS colour)'),
    slides: z.array(z.object({
      imageUrl: safeOptionalAssetUrlSchema.optional().describe('Slide image URL'),
      imageAlt: field('Slide alternative text'),
      caption: field('Caption (optional)'),
    })),
  }),
    eventGallery: z.object({
      heading: field('Heading'),
      initialVisibleCount: z.number().int().min(1).max(60).optional().describe('Initial visible events'),
      loadMoreLabel: field('Load more button label'),
      events: z.array(z.object({
        title: z.string(),
        date: field('Event date'),
        category: field('Location / category'),
        coverImageUrl: safeOptionalAssetUrlSchema.optional().describe('Cover image URL'),
        coverImageAlt: field('Cover image alternative text'),
        photos: z.array(safeOptionalAssetUrlSchema).optional(),
      })),
    }),
    profileGrid: z.object({
      heading: field('Heading'),
      showDivider: z.boolean().optional().describe('Show bottom divider'),
      profiles: z.array(z.object({
        name: z.string(),
        role: field('Role or designation'),
        imageUrl: safeOptionalAssetUrlSchema.optional().describe('Portrait image URL'),
        imageAlt: field('Portrait alternative text'),
        biography: field('Biography (blank line separates paragraphs)'),
      })),
    }),
  };

export type MarketingBlockType = keyof typeof marketingBlockSchemas;
export type MarketingBlockProps<T extends MarketingBlockType> = z.infer<(typeof marketingBlockSchemas)[T]>;

export function isMarketingBlock(component: string): component is MarketingBlockType {
  return Object.hasOwn(marketingBlockSchemas, component);
}

export function getMarketingBlockFields(component: MarketingBlockType) {
  return Object.entries(marketingBlockSchemas[component].shape)
    .map(([key, schema]) => [key, schema.description ?? key] as const);
}

export function newMarketingBlock(id: string, component: MarketingBlockType): LayoutBlockNode {
  const defaults = {
    breadcrumbs: { homeLabel: 'Home', currentLabel: 'Current page' },
    heroBanner: { heading: 'Page title' },
    bigHeroBanner: { heading: 'Page title', enableAnimation: true },
    slider: { loop: false, enableAnimation: true },
    realStoriesSlider: { heading: 'Real Stories', stories: [{ quote: '', name: '' }], enableAnimation: true, autoScroll: false },
    brandTile: { name: 'Brand name', ctaLabel: 'Learn more' },
    mediaTiles: { items: [], enableAnimation: true },
    basicTiles: { items: [], enableAnimation: true },
    contentFeature: { heading: 'National Presence, Local Delivery', textSide: 'right', enableAnimation: true },
    valueWheel: { value: '2.6k', circleColor: '#b16d00', appearance: 'outline', enableAnimation: true },
    informationTile: { heading: 'Information tile', ctaLabel: 'Learn More' },
    brandStatement: {
      statement: 'Introduce your initiative or brand with a concise statement.',
      italic: true,
      showAccentGraphic: true,
    },
    impactBanner: {
      heading: 'Making A Positive Impact',
      description: 'Highlight partner organisations, supporters or key impact imagery.',
      overlayColor: 'rgba(0, 5, 52, 0.72)',
      slides: [],
    },
    eventGallery: {
      heading: 'Event Gallery',
      initialVisibleCount: 9,
      loadMoreLabel: 'Load more',
      events: [],
    },
    profileGrid: {
      heading: 'IntoWork Board',
      showDivider: false,
      profiles: [],
    },
  } satisfies { [T in MarketingBlockType]: MarketingBlockProps<T> };
  return { id, component, props: defaults[component] };
}

export const navigationTilesSchema = z.object({
  heading: z.string().optional(),
  headingAlignment: z.enum(['center', 'left']).optional(),
  items: z.array(z.object({
    title: z.string(),
    href: safeOptionalHrefSchema,
    imageUrl: safeOptionalAssetUrlSchema.optional(),
  })),
  enableAnimation: enableAnimationField(),
});

export type NavigationTilesProps = z.infer<typeof navigationTilesSchema>;
