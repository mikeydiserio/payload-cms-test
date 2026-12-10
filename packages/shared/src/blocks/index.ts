import type { Block, Field } from 'payload'
import { presentationField } from '../fields/presentation'
import { checkbox, enableAnimation, href, image, text, textarea } from './fields'

/**
 * Every layout block from the nobs-cms intowork-demo, expressed as Payload blocks.
 *
 * Field names match the source component props (`heading`, `ctaHref`, …) so the
 * ported UI components receive the same props. Source `*Url` image props become
 * Media uploads named without the suffix (`imageUrl` → `image`).
 *
 * Blocks are registered once on the config (`config.blocks`) and referenced by slug
 * (`blockReferences`) so Grid / Layout container cells can nest any block, including
 * another Grid, without duplicating schemas.
 */

const block = (config: Omit<Block, 'fields'> & { fields: Field[] }): Block => ({
  ...config,
  fields: [...config.fields, presentationField],
})

// ─── Banners & heroes ─────────────────────────────────────────────────────

const heroBanner = block({
  slug: 'heroBanner',
  labels: { singular: 'Hero banner', plural: 'Hero banners' },
  admin: { group: 'Banners' },
  fields: [
    text('eyebrow', 'Eyebrow'),
    text('heading', 'Heading'),
    textarea('description', 'Description'),
    {
      type: 'row',
      fields: [
        {
          name: 'backgroundMode',
          type: 'select',
          label: 'Banner background',
          options: [
            { label: 'Colour', value: 'colour' },
            { label: 'Image', value: 'image' },
            { label: 'Video', value: 'video' },
          ],
        },
        {
          name: 'contentAlignment',
          type: 'select',
          label: 'Content alignment',
          options: ['left', 'center', 'right'],
        },
      ],
    },
    image('image', 'Background image'),
    text('videoUrl', 'Background video URL', {
      admin: { condition: (_, sibling) => sibling?.backgroundMode === 'video' },
    } as Partial<Field>),
    image('fallbackImage', 'Video fallback image', {
      admin: { condition: (_, sibling) => sibling?.backgroundMode === 'video' },
    } as Partial<Field>),
    {
      type: 'row',
      fields: [text('backgroundColor', 'Background colour (CSS colour)'), text('backgroundGradient', 'Background gradient (CSS gradient)')],
    },
    { type: 'row', fields: [text('ctaLabel', 'Button label'), href('ctaHref', 'Button URL')] },
  ],
})

const bigHeroBanner = block({
  slug: 'bigHeroBanner',
  labels: { singular: 'Big hero banner', plural: 'Big hero banners' },
  admin: { group: 'Banners' },
  fields: [
    text('heading', 'Heading'),
    textarea('description', 'Description'),
    image('image', 'Image'),
    text('imageAlt', 'Image alternative text'),
    { type: 'row', fields: [text('ctaLabel', 'Button label'), href('ctaHref', 'Button URL')] },
    enableAnimation,
  ],
})

const hero = block({
  slug: 'hero',
  labels: { singular: 'Hero', plural: 'Heroes' },
  admin: { group: 'Banners' },
  fields: [
    text('eyebrow', 'Eyebrow'),
    text('heading', 'Heading'),
    textarea('subheading', 'Subheading'),
    { type: 'row', fields: [text('primaryCtaLabel', 'Primary button label'), href('primaryCtaHref', 'Primary button URL')] },
    { type: 'row', fields: [text('secondaryCtaLabel', 'Secondary button label'), href('secondaryCtaHref', 'Secondary button URL')] },
  ],
})

const impactBanner = block({
  slug: 'impactBanner',
  labels: { singular: 'Impact banner', plural: 'Impact banners' },
  admin: { group: 'Banners' },
  fields: [
    text('heading', 'Heading'),
    textarea('description', 'Description'),
    image('backgroundImage', 'Background image'),
    text('overlayColor', 'Overlay colour (CSS colour)'),
    {
      name: 'slides',
      type: 'array',
      fields: [image('image', 'Slide image'), text('imageAlt', 'Slide alternative text'), text('caption', 'Caption (optional)')],
    },
  ],
})

const brandStatement = block({
  slug: 'brandStatement',
  labels: { singular: 'Brand statement', plural: 'Brand statements' },
  admin: { group: 'Banners' },
  fields: [
    image('logo', 'Logo'),
    text('logoAlt', 'Logo alternative text'),
    text('heading', 'Heading (optional)'),
    textarea('statement', 'Lead statement'),
    checkbox('italic', 'Italicise statement'),
    checkbox('showAccentGraphic', 'Show decorative arc graphic'),
  ],
})

// ─── Tiles & cards ───────────────────────────────────────────────────────

const informationTile = block({
  slug: 'informationTile',
  labels: { singular: 'Information tile', plural: 'Information tiles' },
  admin: { group: 'Tiles' },
  fields: [
    text('heading', 'Title'),
    textarea('description', 'Description'),
    image('image', 'Image'),
    text('imageAlt', 'Image alternative text'),
    { type: 'row', fields: [text('ctaLabel', 'Link label'), href('ctaHref', 'Link URL')] },
  ],
})

const brandTile = block({
  slug: 'brandTile',
  labels: { singular: 'Brand tile', plural: 'Brand tiles' },
  admin: { group: 'Tiles' },
  fields: [
    text('name', 'Brand name'),
    image('logo', 'Logo'),
    textarea('description', 'Description'),
    { type: 'row', fields: [text('ctaLabel', 'Link label'), href('ctaHref', 'Link destination URL')] },
  ],
})

const valueWheel = block({
  slug: 'valueWheel',
  labels: { singular: 'Value wheel', plural: 'Value wheels' },
  admin: { group: 'Tiles' },
  fields: [
    text('value', 'Text inside the circle'),
    text('caption', 'Text below the circle'),
    {
      type: 'row',
      fields: [
        text('circleColor', 'Circle colour (CSS colour)'),
        { name: 'appearance', type: 'select', label: 'Circle style', options: ['outline', 'filled'] },
      ],
    },
    enableAnimation,
  ],
})

const navigationTiles = block({
  slug: 'navigationTiles',
  labels: { singular: 'Navigation tiles', plural: 'Navigation tiles' },
  admin: { group: 'Tiles' },
  fields: [
    text('heading', 'Heading'),
    { name: 'headingAlignment', type: 'select', options: ['center', 'left'] },
    {
      name: 'items',
      type: 'array',
      fields: [text('title', 'Title', { required: true } as Partial<Field>), href('href', 'Link URL'), image('image', 'Image')],
    },
    enableAnimation,
  ],
})

const basicTiles = block({
  slug: 'basicTiles',
  labels: { singular: 'Basic tiles', plural: 'Basic tiles' },
  admin: { group: 'Tiles' },
  fields: [
    {
      name: 'items',
      type: 'array',
      maxRows: 6,
      fields: [
        image('image', 'Image'),
        text('imageAlt', 'Image alternative text'),
        href('href', 'Link URL'),
        text('heading', 'Heading', { required: true } as Partial<Field>),
        textarea('description', 'Description'),
      ],
    },
    { type: 'row', fields: [text('ctaLabel', 'CTA label'), href('ctaHref', 'CTA destination URL')] },
    enableAnimation,
  ],
})

const mediaTiles = block({
  slug: 'mediaTiles',
  labels: { singular: 'Media tiles', plural: 'Media tiles' },
  admin: { group: 'Tiles' },
  fields: [
    text('heading', 'Heading'),
    checkbox('showSearchBar', 'Show search & filter bar placeholder'),
    {
      name: 'items',
      type: 'array',
      fields: [
        {
          name: 'icon',
          type: 'select',
          options: [
            { label: 'Article', value: 'article' },
            { label: 'Announcement', value: 'announcement' },
            { label: 'Video', value: 'video' },
            { label: 'No icon', value: 'none' },
          ],
        },
        text('title', 'Title', { required: true } as Partial<Field>),
        textarea('description', 'Description'),
        text('backgroundColor', 'Background colour'),
        href('href', 'Article URL'),
      ],
    },
    enableAnimation,
  ],
})

const contentFeature = block({
  slug: 'contentFeature',
  labels: { singular: 'Content feature', plural: 'Content features' },
  admin: { group: 'Tiles' },
  fields: [
    text('badge', 'Pill label'),
    text('heading', 'Title'),
    textarea('description', 'Description'),
    { type: 'row', fields: [text('ctaLabel', 'CTA label'), href('ctaHref', 'CTA destination URL')] },
    image('image', 'Feature image'),
    text('imageAlt', 'Image alternative text'),
    text('videoUrl', 'Feature video URL'),
    text('captionsUrl', 'English video captions URL (WebVTT)'),
    { name: 'textSide', type: 'select', label: 'Text position', options: ['left', 'right'] },
    enableAnimation,
  ],
})

const features = block({
  slug: 'features',
  labels: { singular: 'Features', plural: 'Features' },
  admin: { group: 'Tiles' },
  fields: [
    text('heading', 'Heading'),
    { name: 'items', type: 'array', fields: [text('title', 'Title'), textarea('description', 'Description')] },
  ],
})

// ─── Sliders & galleries ────────────────────────────────────────────────

const slider = block({
  slug: 'slider',
  labels: { singular: 'Slider', plural: 'Sliders' },
  admin: { group: 'Sliders & galleries' },
  fields: [
    text('heading', 'Heading (optional)'),
    checkbox('loop', 'Loop from last to first'),
    { type: 'row', fields: [text('previousLabel', 'Previous button label'), text('nextLabel', 'Next button label')] },
    enableAnimation,
    {
      name: 'slides',
      type: 'blocks',
      blocks: [],
      // Matches `sliderSlideComponents` in the source.
      blockReferences: ['brandTile', 'informationTile', 'valueWheel'],
    },
  ],
})

const realStoriesSlider = block({
  slug: 'realStoriesSlider',
  labels: { singular: 'Real stories slider', plural: 'Real stories sliders' },
  admin: { group: 'Sliders & galleries' },
  fields: [
    text('heading', 'Section label'),
    {
      name: 'stories',
      type: 'array',
      fields: [
        textarea('quote', 'Quote', { required: true } as Partial<Field>),
        text('name', 'Name', { required: true } as Partial<Field>),
        text('role', 'Role or organisation'),
        image('image', 'Portrait'),
        text('imageAlt', 'Portrait alternative text'),
      ],
    },
    enableAnimation,
    checkbox('autoScroll', 'Enable auto-scrolling'),
  ],
})

const eventGallery = block({
  slug: 'eventGallery',
  labels: { singular: 'Event gallery', plural: 'Event galleries' },
  admin: { group: 'Sliders & galleries' },
  fields: [
    text('heading', 'Heading'),
    {
      type: 'row',
      fields: [
        { name: 'initialVisibleCount', type: 'number', min: 1, max: 60, label: 'Initial visible events' },
        text('loadMoreLabel', 'Load more button label'),
      ],
    },
    {
      name: 'events',
      type: 'array',
      fields: [
        text('title', 'Title', { required: true } as Partial<Field>),
        { type: 'row', fields: [text('date', 'Event date'), text('category', 'Location / category')] },
        image('coverImage', 'Cover image'),
        text('coverImageAlt', 'Cover image alternative text'),
        image('photos', 'Photos', { hasMany: true } as Partial<Field>),
      ],
    },
  ],
})

const profileGrid = block({
  slug: 'profileGrid',
  labels: { singular: 'Profile grid', plural: 'Profile grids' },
  admin: { group: 'Sliders & galleries' },
  fields: [
    text('heading', 'Heading'),
    checkbox('showDivider', 'Show bottom divider'),
    {
      name: 'profiles',
      type: 'array',
      fields: [
        text('name', 'Name', { required: true } as Partial<Field>),
        text('role', 'Role or designation'),
        image('image', 'Portrait image'),
        text('imageAlt', 'Portrait alternative text'),
        textarea('biography', 'Biography (blank line separates paragraphs)'),
      ],
    },
  ],
})

// ─── Content ────────────────────────────────────────────────────────────

const richText = block({
  slug: 'richText',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  admin: { group: 'Content' },
  fields: [
    {
      name: 'content',
      type: 'richText',
      label: 'Content',
      admin: { description: 'Preferred editor for new content.' },
    },
    {
      name: 'html',
      type: 'code',
      label: 'HTML (advanced)',
      admin: {
        language: 'html',
        description:
          'Sanitised HTML rendered when the rich text editor above is empty. Used for migrated content that needs classes such as accordions (<details>), inline logos or photo masonry.',
      },
    },
  ],
})

const imageBlock = block({
  slug: 'image',
  labels: { singular: 'Image', plural: 'Images' },
  admin: { group: 'Content' },
  fields: [image('image', 'Image'), text('alt', 'Alternative text override'), text('caption', 'Caption')],
})

const cta = block({
  slug: 'cta',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  admin: { group: 'Content' },
  fields: [
    text('heading', 'Heading'),
    textarea('description', 'Description'),
    { type: 'row', fields: [text('buttonLabel', 'Button label'), href('buttonHref', 'Button URL')] },
  ],
})

const formBlock = block({
  slug: 'formBlock',
  labels: { singular: 'Form', plural: 'Forms' },
  admin: { group: 'Content' },
  fields: [
    text('heading', 'Heading'),
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
  ],
})

const blogList = block({
  slug: 'blogList',
  labels: { singular: 'Blog list', plural: 'Blog lists' },
  admin: { group: 'Content' },
  fields: [text('heading', 'Heading'), { name: 'limit', type: 'number', min: 1, max: 20, defaultValue: 3 }],
})

const directoryFeed = block({
  slug: 'directoryFeed',
  labels: { singular: 'Directory feed', plural: 'Directory feeds' },
  admin: { group: 'Content' },
  fields: [
    text('heading', 'Heading', { defaultValue: 'Find a Location or Service' } as Partial<Field>),
    textarea('subheading', 'Subheading'),
    text('searchPlaceholder', 'Search placeholder'),
    { type: 'row', fields: [text('categoryLabel', 'Category label'), text('locationLabel', 'Location label')] },
    text('emptyMessage', 'Empty message'),
    {
      type: 'row',
      fields: [
        { name: 'pageSize', type: 'number', min: 3, max: 48, defaultValue: 12 },
        { name: 'columns', type: 'select', options: ['1', '2', '3'], defaultValue: '3' },
      ],
    },
    {
      type: 'row',
      fields: [
        checkbox('showSearch', 'Show search', true),
        checkbox('showCategoryFilter', 'Show category filter', true),
        checkbox('showLocationFilter', 'Show location filter', true),
      ],
    },
    text('ctaLabel', 'CTA label'),
  ],
})

// ─── Layout containers ──────────────────────────────────────────────────

/** Block slugs allowed inside the page body and inside container cells. */
export const layoutBlockSlugs = [
  'heroBanner',
  'bigHeroBanner',
  'hero',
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
  'formBlock',
  'features',
  'blogList',
  'directoryFeed',
  'columns',
  'grid',
] as const

export type LayoutBlockSlug = (typeof layoutBlockSlugs)[number]

/**
 * Blocks allowed inside a Grid / Layout container cell. Containers are excluded:
 * Payload's field traversal recurses forever on a block that references itself, so
 * nesting is one level deep (the source allowed 8, but its content only uses 1).
 */
export const cellBlockSlugs = layoutBlockSlugs.filter(
  (slug): slug is Exclude<LayoutBlockSlug, 'grid' | 'columns'> => slug !== 'grid' && slug !== 'columns',
)

const cellsField = (description: string): Field => ({
  name: 'cells',
  type: 'array',
  label: 'Cells',
  admin: { description, initCollapsed: true },
  fields: [{ name: 'blocks', type: 'blocks', blocks: [], blockReferences: [...cellBlockSlugs] }],
})

const grid = block({
  slug: 'grid',
  labels: { singular: 'Grid', plural: 'Grids' },
  admin: { group: 'Layout' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'gridColumns', type: 'number', min: 1, max: 12, defaultValue: 3, label: 'Columns' },
        { name: 'gridRows', type: 'number', min: 1, max: 12, defaultValue: 1, label: 'Rows' },
        {
          name: 'rowVariant',
          type: 'select',
          label: 'Row style',
          defaultValue: 'default',
          options: [
            { label: 'Default', value: 'default' },
            { label: 'Impact statistics (3 → 1 column on small screens)', value: 'impact' },
          ],
        },
      ],
    },
    cellsField('Cells fill the grid left-to-right, top-to-bottom (columns × rows).'),
  ],
})

const columns = block({
  slug: 'columns',
  labels: { singular: 'Layout container', plural: 'Layout containers' },
  admin: { group: 'Layout' },
  fields: [
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'two',
      options: [
        { label: 'Full width', value: 'full' },
        { label: '50 / 50', value: 'two' },
        { label: 'Thirds (1/3)', value: 'three' },
        { label: '1/3 + 2/3', value: 'thirdSplit' },
        { label: 'Quarters (1/4)', value: 'four' },
        { label: '1/4 + 3/4', value: 'quarterSplit' },
      ],
    },
    cellsField('One cell per column.'),
  ],
})

/** Registered on `config.blocks`; collections reference them by slug. */
export const allBlocks: Block[] = [
  heroBanner,
  bigHeroBanner,
  hero,
  impactBanner,
  brandStatement,
  informationTile,
  brandTile,
  valueWheel,
  navigationTiles,
  basicTiles,
  mediaTiles,
  contentFeature,
  features,
  slider,
  realStoriesSlider,
  eventGallery,
  profileGrid,
  richText,
  imageBlock,
  cta,
  formBlock,
  blogList,
  directoryFeed,
  grid,
  columns,
]

export const layoutField: Field = {
  name: 'layout',
  type: 'blocks',
  label: 'Page blocks',
  blocks: [],
  blockReferences: [...layoutBlockSlugs],
}
