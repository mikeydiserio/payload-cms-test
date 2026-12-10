import type { Metadata } from 'next'
import { BlogIndexView, type BlogListItem } from '@payload-cms/shared/components/site/BlogIndexView'
import { getPayloadClient } from '@payload-cms/shared/lib/payload/client'
import { listCategories } from '@payload-cms/shared/lib/payload/delivery'
import { mediaUrl } from '@payload-cms/shared/lib/payload/media'
import { loadSiteLayout } from '@payload-cms/shared/lib/payload/site'
import type { Media, User } from '@payload-cms/shared/payload-types'

export const dynamic = 'force-dynamic'

interface BlogIndexProps {
  searchParams: Promise<{ category?: string }>
}

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Latest articles and updates.',
}

async function listBlogItems(category?: string): Promise<BlogListItem[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: {
      and: [
        { _status: { equals: 'published' } },
        ...(category ? [{ 'taxonomies.slug': { equals: category } }] : []),
      ],
    },
    sort: '-publishedAt',
    limit: 100,
    depth: 1,
    // Author names live on Users, which the public cannot read; filtered explicitly above.
    overrideAccess: true,
  })
  return docs.map((post) => {
    const author = typeof post.author === 'object' && post.author ? (post.author as User) : null
    const image = typeof post.featuredImage === 'object' && post.featuredImage ? (post.featuredImage as Media) : null
    const url = mediaUrl(image)
    return {
      id: String(post.id),
      title: post.title,
      slug: post.slug,
      routePath: `/blog/${post.slug}`,
      excerpt: post.excerpt ?? null,
      publishedAt: post.publishedAt ?? null,
      author: { id: author ? String(author.id) : 'site', name: author?.name ?? 'IntoWork Australia' },
      featuredImage: url ? { url, altText: image?.alt ?? '' } : null,
    }
  })
}

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const { category } = await searchParams
  const activeCategory = category?.slice(0, 120) || undefined
  const [site, posts, categories] = await Promise.all([
    loadSiteLayout(),
    listBlogItems(activeCategory),
    listCategories(),
  ])

  return <BlogIndexView site={site} posts={posts} categories={categories} activeCategory={activeCategory} />
}
