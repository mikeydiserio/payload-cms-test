import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CmsPage } from '@payload-cms/shared/components/site/cms-page'
import { getPostBySlug } from '@payload-cms/shared/lib/payload/delivery'
import { buildMetadataFromLayout } from '@payload-cms/shared/lib/payload/metadata'
import { applyRedirect } from '@payload-cms/shared/lib/payload/redirects'

export const dynamic = 'force-dynamic'

interface BlogPostProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params
  return buildMetadataFromLayout(await getPostBySlug(slug))
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params
  const payload = await getPostBySlug(slug)
  if (!payload) {
    await applyRedirect(`/blog/${slug}`)
    notFound()
  }
  return <CmsPage payload={payload} />
}
