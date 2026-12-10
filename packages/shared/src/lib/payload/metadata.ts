import type { Metadata } from 'next'
import type { LayoutDeliveryPayload } from '../shared/index'
import { SITE_URL } from './site'

/** Port of the source `buildMetadataFromLayout` (the admin-bar meta tags are dropped). */
export function buildMetadataFromLayout(payload: LayoutDeliveryPayload | null): Metadata {
  if (!payload) return { title: 'Page Not Found' }

  const { route, site } = payload
  const title = route.seo.metaTitle || route.title
  const template = site.seoDefaults.titleTemplate
  const pageTitle = template?.includes('%s') ? template.replaceAll('%s', () => title) : title
  const description = route.seo.metaDescription || route.excerpt || site.seoDefaults.defaultDescription
  const ogImage = route.seo.ogImageUrl || route.featuredImage?.url || site.seoDefaults.defaultOgImage
  const siteUrl = site.siteUrl || SITE_URL
  const canonical = route.seo.canonicalUrl || `${siteUrl}${route.routePath}`

  return {
    title: { absolute: pageTitle },
    metadataBase: new URL(siteUrl),
    description,
    alternates: { canonical },
    robots: payload.mode === 'preview' || route.seo.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: route.seo.ogTitle || title,
      description: route.seo.ogDescription || description,
      type: route.type === 'POST' ? 'article' : 'website',
      url: canonical,
      siteName: site.name,
      images: ogImage ? [{ url: ogImage }] : undefined,
      publishedTime: route.publishedAt ?? undefined,
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title: route.seo.ogTitle || title,
      description: route.seo.ogDescription || description,
      images: ogImage ? [ogImage] : undefined,
    },
  }
}
