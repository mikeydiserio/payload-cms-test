import type { LayoutBlockNode } from './types'

/**
 * Converts the nobs-cms layout tree (`LayoutBlockNode`) into Payload block data that
 * matches `src/blocks/index.ts`. See DECISIONS.md D6 for the mapping table.
 */

export interface TransformContext {
  /** Returns the Media id for an image URL, creating the Media doc once per URL. */
  media: (url: string, alt: string | undefined) => Promise<number | undefined>
  /** Returns the form id for a source form slug. */
  formId: (slug: string) => number | undefined
  warn: (message: string) => void
}

export interface PageBreadcrumbs {
  enabled: boolean
  homeLabel?: string
  parentLabel?: string
  parentHref?: string
  currentLabel?: string
}

type Data = Record<string, unknown>

const IMAGE_KEYS: Record<string, { field: string; alt?: string }> = {
  imageUrl: { field: 'image', alt: 'imageAlt' },
  logoUrl: { field: 'logo', alt: 'logoAlt' },
  backgroundImageUrl: { field: 'backgroundImage' },
  fallbackImageUrl: { field: 'fallbackImage' },
  coverImageUrl: { field: 'coverImage', alt: 'coverImageAlt' },
}

const BLOCK_TYPES: Record<string, string> = {
  form: 'formBlock',
  DirectoryFeed: 'directoryFeed',
}

const KNOWN = new Set([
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
  'form',
  'features',
  'blogList',
  'DirectoryFeed',
  'columns',
  'grid',
])

const COLUMN_PRESET_COUNTS: Record<string, number> = { full: 1, two: 2, three: 3, thirdSplit: 2, four: 4, quarterSplit: 2 }

const isRecord = (value: unknown): value is Data => typeof value === 'object' && value !== null && !Array.isArray(value)

async function mapFields(source: Data, ctx: TransformContext, where: string): Promise<Data> {
  const out: Data = {}
  for (const [key, value] of Object.entries(source)) {
    const image = IMAGE_KEYS[key]
    if (image) {
      if (typeof value === 'string' && value) {
        const alt = image.alt ? source[image.alt] : undefined
        const id = await ctx.media(value, typeof alt === 'string' ? alt : undefined)
        if (id !== undefined) out[image.field] = id
      }
      continue
    }
    if (key === 'photos' && Array.isArray(value)) {
      const ids: number[] = []
      for (const url of value) {
        if (typeof url !== 'string' || !url) continue
        const id = await ctx.media(url, undefined)
        if (id !== undefined) ids.push(id)
      }
      out.photos = ids
      continue
    }
    if (Array.isArray(value) && value.every(isRecord)) {
      out[key] = await Promise.all(value.map((item, index) => mapFields(item, ctx, `${where}.${key}[${index}]`)))
      continue
    }
    if (value === null || value === undefined) continue
    out[key] = value
  }
  return out
}

function slotsFor(node: LayoutBlockNode): string[] {
  const props = node.props ?? {}
  const count =
    node.component === 'grid'
      ? clamp(props.gridColumns, 3) * clamp(props.gridRows, 1)
      : (COLUMN_PRESET_COUNTS[typeof props.layout === 'string' ? props.layout : 'two'] ?? 2)
  const slots = Array.from({ length: count }, (_, index) => `column-${index + 1}`)
  for (const key of Object.keys(node.children ?? {})) {
    if (!slots.includes(key) && node.children?.[key]?.length) slots.push(key)
  }
  return slots
}

function clamp(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isInteger(value) ? Math.min(12, Math.max(1, value)) : fallback
}

export async function transformBlock(node: LayoutBlockNode, ctx: TransformContext, depth = 0): Promise<Data> {
  if (!KNOWN.has(node.component)) {
    throw new Error(`Unknown source component "${node.component}" in block "${node.id}"`)
  }
  const blockType = BLOCK_TYPES[node.component] ?? node.component
  const props = node.props ?? {}
  const block: Data = { blockType }

  switch (node.component) {
    case 'image': {
      const url = typeof props.url === 'string' ? props.url : ''
      const alt = typeof props.alt === 'string' ? props.alt : ''
      if (url) {
        const id = await ctx.media(url, alt)
        if (id !== undefined) block.image = id
      }
      if (alt) block.alt = alt
      if (typeof props.caption === 'string' && props.caption) block.caption = props.caption
      break
    }
    case 'form': {
      const slug = typeof props.formSlug === 'string' ? props.formSlug : ''
      const id = ctx.formId(slug)
      if (id === undefined) throw new Error(`Block "${node.id}" references unknown form "${slug}"`)
      block.form = id
      if (typeof props.heading === 'string') block.heading = props.heading
      break
    }
    case 'grid':
    case 'columns': {
      if (depth > 0) throw new Error(`Block "${node.id}" nests a container inside a container (unsupported, see D8)`)
      Object.assign(block, await mapFields(props, ctx, node.id))
      if (node.component === 'grid') block.rowVariant = node.id === 'home-impact' ? 'impact' : 'default'
      block.cells = await Promise.all(
        slotsFor(node).map(async (slot) => ({
          blocks: await Promise.all((node.children?.[slot] ?? []).map((child) => transformBlock(child, ctx, depth + 1))),
        })),
      )
      break
    }
    case 'slider': {
      Object.assign(block, await mapFields(props, ctx, node.id))
      block.slides = await Promise.all((node.children?.slides ?? []).map((child) => transformBlock(child, ctx, depth)))
      break
    }
    case 'DirectoryFeed': {
      const { endpoint: _endpoint, columns, ...rest } = props
      Object.assign(block, await mapFields(rest, ctx, node.id))
      if (typeof columns === 'number') block.columns = String(columns)
      break
    }
    default:
      Object.assign(block, await mapFields(props, ctx, node.id))
  }

  if (node.presentation && Object.keys(node.presentation).length > 0) block.presentation = { ...node.presentation }
  return block
}

/** Splits out the breadcrumbs block (a page setting in Payload) and converts the rest. */
export async function transformLayout(
  nodes: LayoutBlockNode[],
  ctx: TransformContext,
): Promise<{ breadcrumbs: PageBreadcrumbs; layout: Data[] }> {
  let breadcrumbs: PageBreadcrumbs = { enabled: false }
  const layout: Data[] = []
  for (const node of nodes) {
    if (node.component === 'breadcrumbs') {
      const p = node.props ?? {}
      const str = (key: string) => (typeof p[key] === 'string' && p[key] ? (p[key] as string) : undefined)
      breadcrumbs = {
        enabled: true,
        homeLabel: str('homeLabel'),
        parentLabel: str('parentLabel'),
        parentHref: str('parentHref'),
        currentLabel: str('currentLabel'),
      }
      continue
    }
    layout.push(await transformBlock(node, ctx))
  }
  return { breadcrumbs, layout }
}
