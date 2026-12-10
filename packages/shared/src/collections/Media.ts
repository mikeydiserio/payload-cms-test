import type { CollectionConfig } from 'payload'
import { anyone, authenticated } from '../access/index'

/**
 * Media library.
 *
 * Each item is either an uploaded file or a reference to an externally hosted
 * asset (`externalUrl`). The external option exists because the migrated IntoWork
 * content hotlinks images from intowork.com.au, which refuses server-side downloads
 * (HTTP 403), so the seed cannot copy those files in. Editors can upload a file onto
 * any external item later; the uploaded file then wins everywhere the item is used.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'externalUrl', 'updatedAt'],
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Alternative text',
      admin: { description: 'Describe the image for screen readers. Leave empty only for decorative images.' },
    },
    {
      name: 'externalUrl',
      type: 'text',
      label: 'External URL',
      index: true,
      admin: {
        description: 'Used when no file is uploaded. Must be an https:// URL.',
      },
      validate: (value: unknown) =>
        !value || (typeof value === 'string' && /^https:\/\/[^\s]+$/i.test(value)) || 'Must be an https:// URL',
    },
    { name: 'caption', type: 'text' },
  ],
  hooks: {
    beforeValidate: [
      ({ data, req, operation, originalDoc }) => {
        const hasFile = Boolean(req.file || data?.filename || originalDoc?.filename)
        const hasExternal = Boolean(data?.externalUrl ?? originalDoc?.externalUrl)
        if ((operation === 'create' || operation === 'update') && !hasFile && !hasExternal) {
          throw new Error('Upload a file or provide an external URL.')
        }
        return data
      },
    ],
  },
  upload: {
    filesRequiredOnCreate: false,
    mimeTypes: ['image/*', 'video/*', 'application/pdf', 'text/vtt'],
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 768 },
      { name: 'hero', width: 1920 },
    ],
    adminThumbnail: 'thumbnail',
  },
}
