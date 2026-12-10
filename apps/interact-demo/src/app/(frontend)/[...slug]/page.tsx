import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CmsPage } from '@payload-cms/shared/components/site/cms-page'
import { getPageByPath } from '@payload-cms/shared/lib/payload/delivery'
import { buildMetadataFromLayout } from '@payload-cms/shared/lib/payload/metadata'
import { applyRedirect } from '@payload-cms/shared/lib/payload/redirects'

export const dynamic = 'force-dynamic'

interface CatchAllProps {
  params: Promise<{ slug: string[] }>
}

const toPath = (slug: string[]) => `/${slug.map((part) => decodeURIComponent(part)).join('/')}`

export async function generateMetadata({ params }: CatchAllProps): Promise<Metadata> {
  const { slug } = await params
  return buildMetadataFromLayout(await getPageByPath(toPath(slug)))
}

export default async function DynamicCmsPage({ params }: CatchAllProps) {
  const { slug } = await params
  const path = toPath(slug)
  const payload = await getPageByPath(path)
  if (!payload) {
    await applyRedirect(path)
    notFound()
  }
  return <CmsPage payload={payload} />
}
