import fs from 'node:fs'
import path from 'node:path'
import type { Payload, RequestContext } from 'payload'
import { normalizePath } from '@payload-cms/shared/fields/path'
import type { Page } from '@payload-cms/shared/payload-types'
import { directoryItems } from './source/directory'
import { sourceForms } from './source/forms'
import { pages as sourcePages, primaryMenu } from './source/intowork-content'
import { intoworkBrands } from './source/shared'
import { footerDefaults, headerDefaults, siteSettingsDefaults } from './source/site'
import type { NavigationItem } from '@payload-cms/shared/seed/types'
import { transformLayout, type TransformContext } from '@payload-cms/shared/seed/transform'

/**
 * Idempotent demo seed. Recreates the nobs-cms intowork-demo content in Payload.
 * Existing records (matched by email / slug / title / path) are left alone unless
 * `refresh` is set, in which case pages are updated as a new published version.
 */

export interface SeedOptions {
  refresh?: boolean
}

const context: RequestContext = { disableRevalidate: true }

interface Summary {
  created: number
  skipped: number
  updated: number
}
const tally = (): Summary => ({ created: 0, skipped: 0, updated: 0 })

const LOGO_PATH = path.resolve(process.cwd(), 'public/brand/intowork.png')

function lexicalParagraph(text: string) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: [
        {
          type: 'paragraph',
          format: '',
          indent: 0,
          version: 1,
          direction: 'ltr',
          textFormat: 0,
          children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
        },
      ],
    },
  }
}

export async function seed(payload: Payload, options: SeedOptions = {}): Promise<void> {
  const warnings: string[] = []
  const warn = (message: string) => {
    warnings.push(message)
    payload.logger.warn(message)
  }
  const counts = { users: tally(), forms: tally(), locations: tally(), pages: tally(), media: tally() }

  // ── Users (dev credentials, identical to the source demo) ────────────────
  const users = [
    { email: 'admin@nobs.local', password: 'Admin1234!', name: 'Alex Admin', role: 'admin' as const },
    { email: 'editor@nobs.local', password: 'Editor1234!', name: 'Erin Editor', role: 'editor' as const },
    { email: 'author@nobs.local', password: 'Author1234!', name: 'Sam Author', role: 'author' as const },
  ]
  for (const user of users) {
    const existing = await payload.find({ collection: 'users', where: { email: { equals: user.email } }, limit: 1 })
    if (existing.docs.length) {
      counts.users.skipped++
      continue
    }
    await payload.create({ collection: 'users', data: user, context })
    counts.users.created++
  }

  // ── Media (one doc per external URL) ────────────────────────────────────
  const mediaCache = new Map<string, number>()
  const media: TransformContext['media'] = async (url, alt) => {
    const cached = mediaCache.get(url)
    if (cached !== undefined) return cached
    if (!/^https:\/\//i.test(url)) {
      warn(`Skipped non-https media URL ${url}`)
      return undefined
    }
    const existing = await payload.find({ collection: 'media', where: { externalUrl: { equals: url } }, limit: 1, depth: 0 })
    const found = existing.docs[0]
    if (found) {
      mediaCache.set(url, found.id)
      counts.media.skipped++
      return found.id
    }
    const created = await payload.create({
      collection: 'media',
      data: { externalUrl: url, alt: alt?.trim() || '' },
      context,
    })
    counts.media.created++
    mediaCache.set(url, created.id)
    return created.id
  }

  async function logoMedia(): Promise<number | undefined> {
    const existing = await payload.find({
      collection: 'media',
      where: { and: [{ alt: { equals: 'IntoWork Australia' } }, { filename: { exists: true } }] },
      limit: 1,
      depth: 0,
    })
    if (existing.docs[0]) return existing.docs[0].id
    if (!fs.existsSync(LOGO_PATH)) {
      warn(`Logo file missing at ${LOGO_PATH}; header and footer will use the /brand/intowork.png fallback`)
      return undefined
    }
    const created = await payload.create({
      collection: 'media',
      data: { alt: 'IntoWork Australia' },
      filePath: LOGO_PATH,
      context,
    })
    counts.media.created++
    return created.id
  }

  // ── Forms ──────────────────────────────────────────────────────────────
  const formIds = new Map<string, number>()
  for (const form of sourceForms) {
    const data = {
      title: form.name,
      slug: form.slug,
      description: form.description,
      honeypotEnabled: form.schema.honeypotEnabled,
      submitButtonLabel: form.schema.submitLabel,
      confirmationType: 'message' as const,
      confirmationMessage: lexicalParagraph(form.schema.successMessage),
      fields: form.schema.fields.map((field) => {
        const base = { name: field.name, label: field.label, required: field.required, width: 100 }
        switch (field.type) {
          case 'select':
            return {
              ...base,
              blockType: 'select' as const,
              options: (field.options ?? []).map(({ label, value }) => ({ label, value })),
            }
          case 'email':
            return { ...base, blockType: 'email' as const, placeholder: field.placeholder }
          case 'textarea':
            return { ...base, blockType: 'textarea' as const, placeholder: field.placeholder }
          default:
            return { ...base, blockType: 'text' as const, placeholder: field.placeholder }
        }
      }),
    }
    const existing = await payload.find({ collection: 'forms', where: { slug: { equals: form.slug } }, limit: 1, depth: 0 })
    const found = existing.docs[0]
    if (found) {
      formIds.set(form.slug, found.id)
      counts.forms.skipped++
      continue
    }
    const created = await payload.create({ collection: 'forms', data, context })
    formIds.set(form.slug, created.id)
    counts.forms.created++
  }

  // ── Directory locations ─────────────────────────────────────────────────
  for (const [index, item] of directoryItems.entries()) {
    const existing = await payload.find({ collection: 'locations', where: { title: { equals: item.title } }, limit: 1, depth: 0 })
    if (existing.docs.length) {
      counts.locations.skipped++
      continue
    }
    await payload.create({
      collection: 'locations',
      data: {
        title: item.title,
        subtitle: item.subtitle,
        category: item.category,
        location: item.location,
        state: item.state,
        postcode: item.postcode,
        summary: item.summary,
        url: item.url,
        phone: item.phone,
        email: item.email,
        badge: item.badge,
        tags: (item.tags ?? []).map((tag) => ({ tag })),
        meta: Object.entries(item.meta ?? {}).map(([label, value]) => ({ label, value: String(value) })),
        sortOrder: index,
      },
      context,
    })
    counts.locations.created++
  }

  // ── Pages ──────────────────────────────────────────────────────────────
  const ctx: TransformContext = { media, formId: (slug) => formIds.get(slug), warn }
  const pageIds = new Map<string, number>()
  for (const page of sourcePages) {
    const pagePath = normalizePath(page.path)
    const { breadcrumbs, layout } = await transformLayout(page.blocks, ctx)
    const data = {
      title: page.title,
      path: pagePath,
      excerpt: page.description,
      layoutVariant: 'default' as const,
      breadcrumbs,
      layout,
      meta: { title: page.title, description: page.description },
      _status: 'published' as const,
    }
    const existing = await payload.find({
      collection: 'pages',
      where: { path: { equals: pagePath } },
      limit: 1,
      depth: 0,
      draft: true,
    })
    const found = existing.docs[0]
    try {
      if (found && !options.refresh) {
        pageIds.set(pagePath, found.id)
        counts.pages.skipped++
        continue
      }
      // Data is built from the typed block configs at runtime; the generated union is too
      // narrow to express it statically, so it is passed through as unknown.
      const pageData = data as unknown as Omit<Page, 'id' | 'createdAt' | 'updatedAt'>
      if (found) {
        await payload.update({ collection: 'pages', id: found.id, data: pageData, draft: false, context })
        pageIds.set(pagePath, found.id)
        counts.pages.updated++
      } else {
        const created = await payload.create({ collection: 'pages', data: pageData, draft: false, context })
        pageIds.set(pagePath, created.id)
        counts.pages.created++
      }
    } catch (error) {
      throw new Error(`Failed to seed page ${pagePath}: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  // ── Globals ────────────────────────────────────────────────────────────
  const [header, footer, settings] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 0 }),
    payload.findGlobal({ slug: 'footer', depth: 0 }),
    payload.findGlobal({ slug: 'site-settings', depth: 0 }),
  ])
  const linkFor = (label: string, href: string, newTab = false) => {
    const [pathname = ''] = href.split(/[?#]/, 1)
    const isPlainInternal = href.startsWith('/') && !href.includes('#') && !href.includes('?')
    const pageId = isPlainInternal ? pageIds.get(normalizePath(pathname)) : undefined
    return pageId !== undefined
      ? { label, newTab, type: 'reference' as const, reference: { relationTo: 'pages' as const, value: pageId } }
      : { label, newTab, type: 'custom' as const, url: href }
  }

  const childrenOf = (parentId: string | undefined): NavigationItem[] =>
    primaryMenu.filter((item) => item.parentId === parentId)
  const navItems = childrenOf(undefined).map((top) => ({
    link: linkFor(top.label, top.href, top.openInNewTab),
    submenu: childrenOf(top.id).map((child) => ({
      link: linkFor(child.label, child.href, child.openInNewTab),
      subItems: childrenOf(child.id).map((leaf) => ({ link: linkFor(leaf.label, leaf.href, leaf.openInNewTab) })),
    })),
  }))
  const deeper = primaryMenu.filter((item) => {
    const parent = primaryMenu.find((p) => p.id === item.parentId)
    const grand = parent && primaryMenu.find((p) => p.id === parent.parentId)
    return Boolean(grand?.parentId)
  })
  if (deeper.length) warn(`${deeper.length} navigation items are nested deeper than 3 levels and were skipped`)

  const logo = !header.createdAt || !footer.createdAt ? await logoMedia() : undefined

  if (!header.createdAt) {
    await payload.updateGlobal({
      slug: 'header',
      data: { ...headerDefaults, logo, navItems },
      context,
    })
  }

  const brands = footerDefaults.brandOrder.flatMap((slug) => {
    if (slug === 'intowork') return [{ name: 'IntoWork', href: '/' }]
    const brand = intoworkBrands.find((entry) => entry.slug === slug)
    return brand ? [{ name: footerDefaults.brandLabels[slug] ?? brand.name, href: brand.website }] : []
  })

  if (!footer.createdAt) {
    await payload.updateGlobal({
      slug: 'footer',
      data: {
        logo,
        address: footerDefaults.address,
        phoneDisplay: footerDefaults.phoneDisplay,
        phoneHref: footerDefaults.phoneHref,
        email: footerDefaults.email,
        aboutHeading: footerDefaults.aboutHeading,
        aboutLinks: footerDefaults.aboutLinks.map(({ label, href, openInNewTab }) => ({ link: linkFor(label, href, openInNewTab) })),
        socialHeading: footerDefaults.socialHeading,
        socialLinks: footerDefaults.socialLinks,
        bottomLinks: footerDefaults.bottomLinks.map(({ label, href, openInNewTab }) => ({ link: linkFor(label, href, openInNewTab) })),
        acknowledgementText: footerDefaults.acknowledgementText,
        showBrands: footerDefaults.showBrands,
        brands,
        copyrightText: footerDefaults.copyrightText,
      },
      context,
    })
  }

  if (!settings.createdAt) {
    await payload.updateGlobal({ slug: 'site-settings', data: siteSettingsDefaults, context })
  }

  payload.logger.info(
    [
      'Seed complete.',
      ...Object.entries(counts).map(
        ([name, c]) => `  ${name}: ${c.created} created, ${c.updated} updated, ${c.skipped} skipped`,
      ),
      `  pages in source: ${sourcePages.length}`,
      `  warnings: ${warnings.length}`,
      ...warnings.map((w) => `    - ${w}`),
    ].join('\n'),
  )
}
