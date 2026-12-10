import type { MetadataRoute } from 'next'
import { getPayloadClient } from '@payload-cms/shared/lib/payload/client'
import { SITE_URL } from '@payload-cms/shared/lib/payload/site'

export const dynamic = 'force-dynamic'

/** Published pages and posts, mirroring the source `/api/v1/seo/sitemap-data` entries. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    if (settings.robotsDisallowAll) return []

    const published = { _status: { equals: 'published' } } as const
    const [pages, posts] = await Promise.all([
      payload.find({ collection: 'pages', where: published, limit: 1000, depth: 0, select: { path: true, updatedAt: true, meta: true } }),
      payload.find({ collection: 'posts', where: published, limit: 1000, depth: 0, select: { slug: true, updatedAt: true, meta: true } }),
    ])

    const entries: MetadataRoute.Sitemap = [
      ...pages.docs
        .filter((page) => !page.meta?.noIndex)
        .map((page) => ({
          url: `${SITE_URL}${page.path === '/' ? '' : page.path}`,
          lastModified: new Date(page.updatedAt),
          changeFrequency: page.path === '/' ? ('daily' as const) : ('weekly' as const),
          priority: page.path === '/' ? 1 : 0.7,
        })),
      ...posts.docs
        .filter((post) => !post.meta?.noIndex)
        .map((post) => ({
          url: `${SITE_URL}/blog/${post.slug}`,
          lastModified: new Date(post.updatedAt),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        })),
    ]
    if (!pages.docs.some(({ path }) => path === '/blog')) {
      entries.push({ url: `${SITE_URL}/blog`, changeFrequency: 'daily' })
    }
    return entries
  } catch {
    return []
  }
}
