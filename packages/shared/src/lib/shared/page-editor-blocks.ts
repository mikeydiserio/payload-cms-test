import { intoworkBrands } from './intowork-brands';
import type { LayoutBlockNode } from './layout';
import { isMarketingBlock, newMarketingBlock } from './marketing-blocks';

export const pageEditorComponents = {
  hero: ['Hero', 'Introduce a page with a headline and a primary action.'],
  heroBanner: ['Hero banner', 'Introduce a page with a full-bleed image or video and optional action.'],
  bigHeroBanner: ['Big Hero Banner', 'Introduce a page with animated text and a circular image.'],
  breadcrumbs: ['Breadcrumbs', 'Show where the current page sits in the site hierarchy.'],
  slider: ['Slider', 'Display a row of cards with navigation controls when the cards overflow.'],
  realStoriesSlider: ['Real Stories Slider', 'Show one story at a time with a portrait, quote and attribution.'],
  brandTile: ['Brand Tile', 'Show a brand logo, a short description and a Learn more link.'],
  mediaTiles: ['MediaTiles', 'Arrange article summaries with icons and coloured backgrounds in staggered columns.'],
  basicTiles: ['BasicTiles', 'Display up to six tiles with an optional action below the group.'],
  contentFeature: ['Content Feature', 'Pair a title, description and action with a featured image or video.'],
  valueWheel: ['Value Wheel', 'Highlight a short value inside a circle with a caption underneath. Use one wheel per Grid column.'],
  navigationTiles: ['Navigation Tiles', 'Use an image-led row of links to help visitors choose a destination.'],
  informationTile: ['Information tile', 'Summarise a topic or organisation and link to more detail.'],
  brandStatement: ['Brand Statement', 'Present a centred logo and lead statement with an optional decorative accent.'],
  impactBanner: ['Impact Banner', 'Combine a full-bleed background banner with supporting copy and a swipeable image carousel.'],
  eventGallery: ['Event Gallery', 'Showcase filterable event photo galleries with load-more pagination and a lightbox viewer.'],
  profileGrid: ['Profile Grid', 'Display board, patron or leadership portrait cards with optional biography modals.'],
  richText: ['Rich text', 'Publish structured headings, paragraphs, links and lists.'],
  image: ['Image', 'Show an image with alternative text and an optional caption.'],
  features: ['Features', 'Present a set of benefits or highlights with concise titles and descriptions.'],
  cta: ['Call to action', 'Give visitors a clear next step and supporting context.'],
  form: ['Form', 'Embed a configured CMS form by its slug.'],
  blogList: ['Blog list', 'Show recent published articles with a configurable limit.'],
  DirectoryFeed: ['Directory Feed', 'Display a searchable, filterable directory or service locator backed by a site extension.'],
  grid: ['Grid', 'Arrange content in responsive rows and columns. Each column can contain blocks, including another Grid.'],
  columns: ['Layout container', 'Arrange blocks in full-width or split layouts. Each column can contain another layout.'],
} as const;

export type PageEditorComponent = keyof typeof pageEditorComponents;
export const pageEditorComponentKeys = Object.keys(pageEditorComponents) as PageEditorComponent[];

export const layoutColumnPresets = {
  full: ['Full width', 1],
  two: ['50 / 50', 2],
  three: ['Thirds (1/3)', 3],
  thirdSplit: ['1/3 + 2/3', 2],
  four: ['Quarters (1/4)', 4],
  quarterSplit: ['1/4 + 3/4', 2],
} as const;

export function getLayoutColumns({ component, props, children }: LayoutBlockNode) {
  const layout = typeof props.layout === 'string' && Object.hasOwn(layoutColumnPresets, props.layout)
    ? props.layout as keyof typeof layoutColumnPresets
    : 'two';
  const count = component === 'grid' ? gridSize(props.gridColumns, 3) : layoutColumnPresets[layout][1];
  const rows = component === 'grid' ? gridSize(props.gridRows, 1) : 1;
  const slots = Array.from({ length: count * rows }, (_, index) => `column-${index + 1}`);
  // Keep content visible when a layout changes to a smaller column count.
  for (const key of Object.keys(children ?? {})) {
    if (!slots.includes(key) && children?.[key]?.length) slots.push(key);
  }
  return { layout, count, rows, slots };
}

function gridSize(value: unknown, fallback: number) {
  return typeof value === 'number' && Number.isInteger(value)
    ? Math.min(12, Math.max(1, value))
    : fallback;
}

export function getGridRows(block: LayoutBlockNode) {
  const { count, slots } = getLayoutColumns(block);
  return Array.from({ length: Math.ceil(slots.length / count) }, (_, index) =>
    slots.slice(index * count, (index + 1) * count),
  );
}

export function createPageEditorBlock(id: string, component: PageEditorComponent): LayoutBlockNode {
  if (isMarketingBlock(component)) return newMarketingBlock(id, component);
  switch (component) {
    case 'navigationTiles':
      return { id, component, props: { heading: 'What We Do', headingAlignment: 'center', items: [], enableAnimation: true } };
    case 'columns':
      return { id, component, props: { layout: 'two' }, children: {} };
    case 'grid':
      return { id, component, props: { gridColumns: 3, gridRows: 2 }, children: {} };
    case 'hero':
      return {
        id,
        component: 'hero',
        props: {
          eyebrow: 'Section Eyebrow',
          heading: 'New Hero Headline',
          subheading: 'Describe your value proposition clearly.',
          primaryCtaLabel: 'Get Started',
          primaryCtaHref: '/contact',
        },
      };
    case 'richText':
      return {
        id,
        component: 'richText',
        props: { html: '<p>Start writing your content here...</p>' },
      };
    case 'image':
      return { id, component: 'image', props: { url: '', alt: '', caption: '' } };
    case 'cta':
      return {
        id,
        component: 'cta',
        props: {
          heading: 'Ready to take the next step?',
          description: 'Add a short supporting line.',
          buttonLabel: 'Contact Us',
          buttonHref: '/contact',
        },
      };
    case 'form':
      return { id, component: 'form', props: { formSlug: 'contact-us', heading: 'Contact Form' } };
    case 'blogList':
      return { id, component: 'blogList', props: { heading: 'Latest Articles', limit: 3 } };
    case 'DirectoryFeed':
      return {
        id,
        component: 'DirectoryFeed',
        props: {
          heading: 'Find a Location or Service',
          subheading: 'Search by keyword, category, or location.',
          endpoint: '/api/v1/extensions/directory/items',
          searchPlaceholder: 'Search locations or services...',
          categoryLabel: 'Category',
          locationLabel: 'Location',
          emptyMessage: 'No matching locations or services found.',
          pageSize: 12,
          columns: 3,
          showSearch: true,
          showCategoryFilter: true,
          showLocationFilter: true,
          ctaLabel: 'Learn more',
        },
      };
    case 'features':
    default:
      return {
        id,
        component: 'features',
        props: {
          heading: 'Key Highlights',
          items: [
            { title: 'Feature One', description: 'Explain the benefit concisely.' },
            { title: 'Feature Two', description: 'Explain the second benefit.' },
          ],
        },
      };
  }
}


export function createBrandSlides(parentId: string): LayoutBlockNode[] {
  return intoworkBrands.map(({ slug, name, description, imageUrl }) => ({
    id: `${parentId}-brand-${slug}`,
    component: 'brandTile',
    props: { name, description, logoUrl: imageUrl, ctaLabel: 'Learn more', ctaHref: `/intoworkgroup/${slug}/` },
  }));
}
