import type { CollectionConfig } from 'payload'
import { isEditorOrAdmin, publishedOrAuthenticated } from '../access/index'
import { layoutField } from '../blocks/index'
import { href } from '../blocks/fields'
import { pathField } from '../fields/path'
import { revalidatePage, revalidatePageDelete } from '../hooks/revalidate'
import { seoTab } from '../fields/seo-tab'
import { previewUrl } from '../utilities/preview-url'

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? ''

/**
 * Pages replace the source CMS "PAGE" content items. The source stores a JSON layout
 * tree (`placeholders.main`); here it is a Payload blocks field (`layout`) edited in
 * the admin with drafts, autosave, version history and live preview.
 */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'path', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'path'],
    livePreview: {
      url: ({ data }) => `${serverUrl}${previewUrl({ path: String(data?.path ?? '/'), collection: 'pages' })}`,
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 834, height: 1112 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
    preview: (data) => `${serverUrl}${previewUrl({ path: String(data?.path ?? '/'), collection: 'pages' })}`,
  },
  access: {
    read: publishedOrAuthenticated,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  versions: {
    drafts: {
      autosave: { interval: 400 },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
  hooks: {
    afterChange: [revalidatePage],
    afterDelete: [revalidatePageDelete],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    pathField,
    {
      name: 'excerpt',
      type: 'textarea',
      admin: { position: 'sidebar', description: 'Short summary used in search results.' },
    },
    {
      name: 'layoutVariant',
      type: 'select',
      defaultValue: 'default',
      admin: { position: 'sidebar', description: '"Blank" hides the site header and footer.' },
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Blog', value: 'blog' },
        { label: 'Landing', value: 'landing' },
        { label: 'Blank', value: 'blank' },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'breadcrumbs',
              type: 'group',
              admin: {
                description:
                  'Breadcrumbs render directly under the first banner. Leave the parent empty to build the trail from the primary navigation.',
              },
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: true },
                {
                  type: 'row',
                  fields: [
                    { name: 'homeLabel', type: 'text', label: 'Home label' },
                    { name: 'parentLabel', type: 'text', label: 'Parent page label' },
                    href('parentHref', 'Parent page URL'),
                    { name: 'currentLabel', type: 'text', label: 'Current page label' },
                  ],
                },
              ],
            },
            layoutField,
          ],
        },
        seoTab,
      ],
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
