import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { draftMode } from 'next/headers'
import { cache } from 'react'
import type { Where } from 'payload'
import type { Category, Form, Media, Page, Post, User } from '../../payload-types'
import type { BlogPostPreview } from '../../components/site/ComponentRegistry'
import type { LayoutBlockNode, LayoutDeliveryPayload, PageBreadcrumbs } from '../shared/index'
import { getPayloadClient } from './client'
import { toPublicForm } from './forms'
import { mediaAlt, mediaUrl } from './media'
import { loadSiteLayout, toDeliverySite, type SiteLayoutData } from './site'

/**
 * Turns Payload documents into the `LayoutDeliveryPayload` the nobs-cms delivery API
 * returned, so the ported PageRenderer and ComponentRegistry render them unchanged.
 * This is the reverse of `src/seed/transform.ts` (DECISIONS.md D23).
 */

type LayoutBlock = NonNullable<Page['layout']>[number]
type Data = Record<string, unknown>

/** Payload upload field → source prop that held the URL (inverse of the seed's IMAGE_KEYS). */
const IMAGE_FIELDS: Record<string, { prop: string; alt?: string }> = {
  image: { prop: 'imageUrl', alt: 'imageAlt' },
  logo: { prop: 'logoUrl', alt: 'logoAlt' },
  backgroundImage: { prop: 'backgroundImageUrl' },
  fallbackImage: { prop: 'fallbackImageUrl' },
  coverImage: { prop: 'coverImageUrl', alt: 'coverImageAlt' },
}

/** Payload block slug → source component name, where they differ. */
const COMPONENTS: Record<string, string> = { formBlock: 'form', directoryFeed: 'DirectoryFeed' }

/** Keys Payload adds that the source props never had. */
const PAYLOAD_KEYS = new Set(['id', 'blockType', 'blockName', 'presentation'])

const isRecord = (value: unknown): value is Data => typeof value === 'object' && value !== null && !Array.isArray(value)
const isMedia = (value: unknown): value is Media => isRecord(value) && ('externalUrl' in value || 'filename' in value || 'url' in value)

/**
 * Converts Payload field data back to source props: uploads become URLs, nulls are
 * dropped (the source zod schemas use `.optional()`, which rejects null), and array
 * row ids are removed.
 */
function toProps(data: Data): Data {
  const out: Data = {}
  for (const [key, value] of Object.entries(data)) {
    if (PAYLOAD_KEYS.has(key) || value === null || value === undefined) continue
    const image = IMAGE_FIELDS[key]
    if (image) {
      const url = mediaUrl(value as Media | number)
      if (url) out[image.prop] = url
      const alt = image.alt
      if (alt && !(typeof data[alt] === 'string' && data[alt])) {
        const fallback = mediaAlt(value as Media | number)
        if (fallback) out[alt] = fallback
      }
      continue
    }
    if (key === 'photos' && Array.isArray(value)) {
      out.photos = value.flatMap((item) => {
        const url = isMedia(item) ? mediaUrl(item) : undefined
        return url ? [url] : []
      })
      continue
    }
    if (Array.isArray(value)) {
      out[key] = value.map((item) => (isRecord(item) ? toProps(item) : item))
      continue
    }
    out[key] = value
  }
  return out
}

function toPresentation(value: unknown): LayoutBlockNode['presentation'] {
  if (!isRecord(value)) return undefined
  const entries = Object.entries(value).filter(([, v]) => v !== null && v !== undefined && v !== '' && v !== false)
  return entries.length > 0 ? (Object.fromEntries(entries) as LayoutBlockNode['presentation']) : undefined
}

function lexicalHtml(value: unknown): string {
  if (!isRecord(value) || !isRecord(value.root)) return ''
  const children = value.root.children
  if (!Array.isArray(children) || children.length === 0) return ''
  return convertLexicalToHTML({ data: value as unknown as SerializedEditorState, disableContainer: true })
}

interface BuildContext {
  blogPosts: (limit: number) => Promise<BlogPostPreview[]>
}

async function toNode(block: LayoutBlock, ctx: BuildContext, index: number): Promise<LayoutBlockNode> {
  const data = block as unknown as Data
  const id = block.id || `${block.blockType}-${index}`
  const component = COMPONENTS[block.blockType] ?? block.blockType
  const node: LayoutBlockNode = { id, component, props: {} }
  const presentation = toPresentation(data.presentation)
  if (presentation) node.presentation = presentation

  switch (block.blockType) {
    case 'image': {
      const url = mediaUrl(block.image)
      node.props = {
        ...(url ? { url } : {}),
        alt: block.alt || mediaAlt(block.image) || '',
        ...(block.caption ? { caption: block.caption } : {}),
      }
      break
    }
    case 'richText': {
      // Lexical wins when an editor wrote it; seeded pages keep their original HTML.
      const html = lexicalHtml(block.content) || block.html || ''
      node.props = { html }
      break
    }
    case 'formBlock': {
      const form = isRecord(block.form) ? toPublicForm(block.form as Form) : null
      node.props = {
        formSlug: form?.slug ?? '',
        ...(block.heading ? { heading: block.heading } : {}),
        form,
      }
      break
    }
    case 'blogList': {
      const limit = block.limit ?? 3
      node.props = { ...toProps(data), limit, posts: await ctx.blogPosts(limit) }
      break
    }
    case 'directoryFeed': {
      const { columns, ...rest } = toProps(data)
      node.props = { ...rest, endpoint: '/api/locations/feed', ...(columns ? { columns: Number(columns) } : {}) }
      break
    }
    case 'slider': {
      const { slides: _slides, ...rest } = data
      node.props = toProps(rest)
      node.children = { slides: await Promise.all((block.slides ?? []).map((slide, i) => toNode(slide as LayoutBlock, ctx, i))) }
      break
    }
    case 'grid':
    case 'columns': {
      const { cells: _cells, ...rest } = data
      node.props = toProps(rest)
      const cells = block.cells ?? []
      node.children = Object.fromEntries(
        await Promise.all(
          cells.map(async (cell, cellIndex) => [
            `column-${cellIndex + 1}`,
            await Promise.all((cell.blocks ?? []).map((child, i) => toNode(child as LayoutBlock, ctx, i))),
          ]),
        ),
      )
      break
    }
    default:
      node.props = toProps(data)
  }
  return node
}

function toBreadcrumbs(value: Page['breadcrumbs']): PageBreadcrumbs | undefined {
  if (!value?.enabled) return undefined
  return {
    enabled: true,
    ...(value.homeLabel ? { homeLabel: value.homeLabel } : {}),
    ...(value.parentLabel ? { parentLabel: value.parentLabel } : {}),
    ...(value.parentHref ? { parentHref: value.parentHref } : {}),
    ...(value.currentLabel ? { currentLabel: value.currentLabel } : {}),
  }
}

// ── Queries ────────────────────────────────────────────────────────────────

const publishedOnly: Where = { _status: { equals: 'published' } }

export const isDraftMode = cache(async () => (await draftMode()).isEnabled)

/** Latest published posts in the BlogList / blog index shape. */
export const listPublishedPosts = cache(async (limit = 50, categorySlug?: string): Promise<BlogPostPreview[]> => {
  const payload = await getPayloadClient()
  const where: Where = categorySlug
    ? { and: [publishedOnly, { 'taxonomies.slug': { equals: categorySlug } }] }
    : publishedOnly
  const { docs } = await payload.find({
    collection: 'posts',
    where,
    sort: '-publishedAt',
    limit,
    depth: 1,
    // Authors' names live on Users, which the public cannot read. Filter explicitly instead.
    overrideAccess: true,
  })
  return docs.map(toPostPreview)
})

export function toPostPreview(post: Post): BlogPostPreview {
  const author = isRecord(post.author) ? (post.author as User) : null
  return {
    id: String(post.id),
    title: post.title,
    routePath: `/blog/${post.slug}`,
    excerpt: post.excerpt ?? null,
    publishedAt: post.publishedAt ?? null,
    author: { name: author?.name ?? 'IntoWork Australia' },
  }
}

const buildContext: BuildContext = { blogPosts: (limit) => listPublishedPosts(limit) }

async function toPlaceholders(layout: Page['layout']) {
  return { main: await Promise.all((layout ?? []).map((block, index) => toNode(block, buildContext, index))) }
}

function baseRoute(doc: Page | Post) {
  return {
    id: String(doc.id),
    customTypeKey: null,
    status: doc._status === 'published' ? ('PUBLISHED' as const) : ('DRAFT' as const),
    versionNumber: 1,
    publishedAt: doc.publishedAt ?? null,
    scheduledAt: null,
    updatedAt: doc.updatedAt,
    seo: {
      ...(doc.meta?.title ? { metaTitle: doc.meta.title } : {}),
      ...(doc.meta?.description ? { metaDescription: doc.meta.description } : {}),
      ...(mediaUrl(doc.meta?.image) ? { ogImageUrl: mediaUrl(doc.meta?.image) } : {}),
      ...(doc.meta?.canonicalUrl ? { canonicalUrl: doc.meta.canonicalUrl } : {}),
      ...(doc.meta?.noIndex ? { noIndex: true } : {}),
    },
  }
}

function envelope(site: SiteLayoutData, draft: boolean, route: LayoutDeliveryPayload['route']): LayoutDeliveryPayload {
  return { mode: draft ? 'preview' : 'live', generatedAt: new Date().toISOString(), site: toDeliverySite(site), route }
}

export const getPageByPath = cache(async (path: string): Promise<LayoutDeliveryPayload | null> => {
  const draft = await isDraftMode()
  const payload = await getPayloadClient()
  const [site, result] = await Promise.all([
    loadSiteLayout(),
    payload.find({
      collection: 'pages',
      where: draft ? { path: { equals: path } } : { and: [{ path: { equals: path } }, publishedOnly] },
      limit: 1,
      depth: 1,
      draft,
      // Draft mode is only enabled by /next/preview after an authenticated check.
      overrideAccess: true,
    }),
  ])
  const page = result.docs[0]
  return page ? buildPagePayload(page, site, draft) : null
})

/** Pure conversion, exported for the smoke check in `src/scripts/check-delivery.ts`. */
export async function buildPagePayload(page: Page, site: SiteLayoutData, draft: boolean): Promise<LayoutDeliveryPayload> {
  return envelope(site, draft, {
    ...baseRoute(page),
    type: 'PAGE',
    slug: page.path === '/' ? '' : (page.path.split('/').filter(Boolean).at(-1) ?? ''),
    routePath: page.path,
    title: page.title,
    excerpt: page.excerpt ?? null,
    featuredImage: null,
    author: { id: 'site', name: site.general.siteName },
    taxonomies: [],
    layout: page.layoutVariant ?? 'default',
    breadcrumbs: toBreadcrumbs(page.breadcrumbs),
    placeholders: await toPlaceholders(page.layout),
  })
}

export const getPostBySlug = cache(async (slug: string): Promise<LayoutDeliveryPayload | null> => {
  const draft = await isDraftMode()
  const payload = await getPayloadClient()
  const [site, result] = await Promise.all([
    loadSiteLayout(),
    payload.find({
      collection: 'posts',
      where: draft ? { slug: { equals: slug } } : { and: [{ slug: { equals: slug } }, publishedOnly] },
      limit: 1,
      depth: 1,
      draft,
      overrideAccess: true,
    }),
  ])
  const post = result.docs[0]
  if (!post) return null

  const author = isRecord(post.author) ? (post.author as User) : null
  const image = isMedia(post.featuredImage) ? post.featuredImage : null
  const imageUrl = mediaUrl(image)
  const placeholders = await toPlaceholders(post.layout)
  const body = lexicalHtml(post.content)
  if (body) placeholders.main.unshift({ id: `post-${post.id}-content`, component: 'richText', props: { html: body } })

  return envelope(site, draft, {
    ...baseRoute(post),
    type: 'POST',
    slug: post.slug,
    routePath: `/blog/${post.slug}`,
    title: post.title,
    excerpt: post.excerpt ?? null,
    featuredImage: imageUrl
      ? { url: imageUrl, altText: image?.alt ?? '', width: image?.width ?? null, height: image?.height ?? null }
      : null,
    author: {
      id: author ? String(author.id) : 'site',
      name: author?.name ?? site.general.siteName,
      image: mediaUrl(author?.avatar) ?? null,
      bio: author?.bio ?? null,
    },
    taxonomies: (post.taxonomies ?? []).flatMap((tax) =>
      isRecord(tax)
        ? [{ id: String(tax.id), kind: (tax as Category).kind === 'tag' ? ('TAG' as const) : ('CATEGORY' as const), name: (tax as Category).name, slug: (tax as Category).slug }]
        : [],
    ),
    layout: 'blog',
    placeholders,
  })
})

export const listCategories = cache(async () => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'categories',
    where: { kind: { equals: 'category' } },
    sort: 'name',
    limit: 200,
    depth: 0,
  })
  return docs.map(({ id, name, slug }) => ({ id: String(id), name, slug }))
})
