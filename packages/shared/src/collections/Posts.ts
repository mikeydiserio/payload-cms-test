import type { CollectionConfig } from 'payload'
import { ownPostOrEditor, publishedOrAuthenticated, authenticated } from '../access/index'
import { layoutField } from '../blocks/index'
import { revalidatePost, revalidatePostDelete } from '../hooks/revalidate'
import { seoTab } from '../fields/seo-tab'
import { previewUrl } from '../utilities/preview-url'

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? ''

/**
 * Blog posts (source content type "POST", served under /blog/<slug>). Posts use the
 * same block layout as pages and render with the narrow blog header.
 */
export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Post', plural: 'Posts' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', '_status', 'publishedAt'],
    group: 'Blog',
    livePreview: {
      url: ({ data }) => `${serverUrl}${previewUrl({ path: `/blog/${String(data?.slug ?? '')}`, collection: 'posts' })}`,
    },
    preview: (data) => `${serverUrl}${previewUrl({ path: `/blog/${String(data?.slug ?? '')}`, collection: 'posts' })}`,
  },
  access: {
    read: publishedOrAuthenticated,
    create: authenticated,
    update: ownPostOrEditor,
    delete: ownPostOrEditor,
  },
  versions: {
    drafts: { autosave: { interval: 400 }, schedulePublish: true },
    maxPerDoc: 50,
  },
  hooks: {
    afterChange: [revalidatePost],
    afterDelete: [revalidatePostDelete],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar' },
      validate: (value: unknown) =>
        (typeof value === 'string' && /^[a-z0-9-]+$/.test(value)) || 'Lowercase letters, numbers and hyphens',
    },
    { name: 'excerpt', type: 'textarea' },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'content',
              type: 'richText',
              admin: { description: 'Article body. Blocks below render after it.' },
            },
            layoutField,
          ],
        },
        seoTab,
      ],
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar' },
      defaultValue: ({ user }) => user?.id,
    },
    {
      name: 'taxonomies',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) =>
            siblingData._status === 'published' && !value ? new Date().toISOString() : value,
        ],
      },
    },
  ],
}
