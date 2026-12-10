import type { MetadataRoute } from 'next'
import { getPayloadClient } from '@payload-cms/shared/lib/payload/client'
import { SITE_URL } from '@payload-cms/shared/lib/payload/site'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  let disallowAll = false
  try {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    disallowAll = Boolean(settings.robotsDisallowAll)
  } catch {
    // Fall back to allowing crawlers, like the source.
  }

  if (disallowAll) return { rules: [{ userAgent: '*', disallow: '/' }] }

  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/next'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
