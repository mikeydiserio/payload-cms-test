import config from '@payload-config'
import { getPayload } from 'payload'
import { normalizePath } from '@payload-cms/shared/fields/path'
import { buildPagePayload } from '@payload-cms/shared/lib/payload/delivery'
import { buildSiteLayout } from '@payload-cms/shared/lib/payload/site'
import type { LayoutBlockNode } from '@payload-cms/shared/lib/shared'
import { pages as sourcePages } from '@/seed/source/intowork-content'

/**
 * Round-trip check for the delivery adapter: every seeded page is read back from
 * Payload, converted with `buildPagePayload`, and diffed against the nobs-cms source
 * layout it was seeded from. Run with `pnpm check:delivery`.
 *
 * Differences that are expected by design are filtered out (see DECISIONS.md D23):
 * block ids, the breadcrumbs block (now a page setting), form/blog/directory data that is
 * resolved on the server, and the grid `rowVariant` that replaces the `home-impact` id.
 */

type Data = Record<string, unknown>
const isRecord = (value: unknown): value is Data => typeof value === 'object' && value !== null && !Array.isArray(value)

const IGNORED_PROPS: Record<string, string[]> = {
  form: ['form'],
  blogList: ['posts', 'limit'],
  DirectoryFeed: ['endpoint'],
  grid: ['rowVariant'],
}

const diffs = new Map<string, { count: number; example: string }>()
function record(key: string, detail: string) {
  const current = diffs.get(key)
  if (current) current.count++
  else diffs.set(key, { count: 1, example: detail })
}

function compareValue(where: string, key: string, source: unknown, delivered: unknown) {
  if (JSON.stringify(source) === JSON.stringify(delivered)) return
  if (Array.isArray(source) && Array.isArray(delivered) && source.length === delivered.length) {
    source.forEach((item, index) => {
      const other = delivered[index]
      if (isRecord(item) && isRecord(other)) compareProps(`${where}.${key}[${index}]`, key, item, other)
      else compareValue(where, `${key}[]`, item, other)
    })
    return
  }
  record(`${key}`, `${where}: source=${JSON.stringify(source)?.slice(0, 80)} delivered=${JSON.stringify(delivered)?.slice(0, 80)}`)
}

function compareProps(where: string, component: string, source: Data, delivered: Data) {
  const ignored = new Set(IGNORED_PROPS[component] ?? [])
  const keys = new Set([...Object.keys(source), ...Object.keys(delivered)])
  for (const key of keys) {
    if (ignored.has(key)) continue
    const s = source[key]
    const d = delivered[key]
    if ((s === undefined || s === null) && d === undefined) continue
    compareValue(where, `${component}.${key}`, s, d)
  }
}

function compareNodes(where: string, source: LayoutBlockNode[], delivered: LayoutBlockNode[]) {
  const visible = source.filter((node) => node.component !== 'breadcrumbs')
  if (visible.length !== delivered.length) {
    record('block count', `${where}: source=${visible.length} delivered=${delivered.length}`)
    return
  }
  visible.forEach((node, index) => {
    const out = delivered[index]!
    const at = `${where}/${node.id}`
    if (node.component !== out.component) record('component', `${at}: ${node.component} → ${out.component}`)
    compareProps(at, node.component, node.props ?? {}, out.props)
    if (JSON.stringify(node.presentation ?? {}) !== JSON.stringify(out.presentation ?? {})) {
      record('presentation', `${at}: ${JSON.stringify(node.presentation)} vs ${JSON.stringify(out.presentation)}`)
    }
    const slots = new Set([...Object.keys(node.children ?? {}), ...Object.keys(out.children ?? {})])
    for (const slot of slots) {
      const s = node.children?.[slot] ?? []
      const d = out.children?.[slot] ?? []
      if (s.length || d.length) compareNodes(`${at}[${slot}]`, s, d)
    }
  })
}

const payload = await getPayload({ config })
let failures = 0
try {
  const [header, footer, settings] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 2 }),
    payload.findGlobal({ slug: 'footer', depth: 2 }),
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
  ])
  const site = buildSiteLayout(header, footer, settings)

  for (const source of sourcePages) {
    const path = normalizePath(source.path)
    const { docs } = await payload.find({ collection: 'pages', where: { path: { equals: path } }, depth: 1, limit: 1 })
    const page = docs[0]
    if (!page) {
      failures++
      payload.logger.error(`Missing page ${path}`)
      continue
    }
    const delivered = await buildPagePayload(page, site, false)
    compareNodes(path, source.blocks as LayoutBlockNode[], delivered.route.placeholders.main ?? [])
    const hadBreadcrumbs = source.blocks.some((node) => node.component === 'breadcrumbs')
    if (hadBreadcrumbs !== Boolean(delivered.route.breadcrumbs?.enabled)) record('breadcrumbs', path)
  }

  const lines = [...diffs.entries()]
    .sort((a, b) => b[1].count - a[1].count)
    .map(([key, { count, example }]) => `  ${String(count).padStart(4)}  ${key}\n        e.g. ${example}`)
  payload.logger.info(
    `Checked ${sourcePages.length} pages, navigation items: ${site.navigation.primary.length}, footer links: ${site.navigation.footer.length}.\n` +
      (lines.length ? `Differences from the source layout:\n${lines.join('\n')}` : 'No differences from the source layout.'),
  )
} finally {
  await payload.destroy()
}
process.exit(failures ? 1 : 0)
