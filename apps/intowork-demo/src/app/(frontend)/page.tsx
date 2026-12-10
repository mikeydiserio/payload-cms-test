import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CmsPage } from '@payload-cms/shared/components/site/cms-page'
import { getPageByPath } from '@payload-cms/shared/lib/payload/delivery'
import { buildMetadataFromLayout } from '@payload-cms/shared/lib/payload/metadata'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadataFromLayout(await getPageByPath('/'))
}

export default async function HomePage() {
  const payload = await getPageByPath('/')
  if (!payload) notFound()
  return <CmsPage payload={payload} />
}
