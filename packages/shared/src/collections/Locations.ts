import type { CollectionConfig } from 'payload'
import { anyone, isEditorOrAdmin } from '../access/index'
import { locationsFeedEndpoint } from '../endpoints/locations-feed'

/**
 * Office and service locations shown by the Directory Feed block.
 * Replaces the source backend's "directory" extension
 * (`/api/v1/extensions/directory/items`); the block reads this collection.
 */
export const Locations: CollectionConfig = {
  slug: 'locations',
  labels: { singular: 'Location', plural: 'Directory locations' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'location', 'state'],
    group: 'Directory',
  },
  access: {
    read: anyone,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  endpoints: [locationsFeedEndpoint],
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'subtitle', type: 'text' },
    {
      type: 'row',
      fields: [
        { name: 'category', type: 'text', index: true },
        { name: 'location', type: 'text', index: true },
        { name: 'state', type: 'text' },
        { name: 'postcode', type: 'text' },
      ],
    },
    { name: 'summary', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'url', type: 'text', label: 'Link URL' },
        { name: 'phone', type: 'text' },
        { name: 'email', type: 'email' },
      ],
    },
    { name: 'badge', type: 'text' },
    { name: 'tags', type: 'array', fields: [{ name: 'tag', type: 'text', required: true }] },
    {
      name: 'meta',
      type: 'array',
      label: 'Extra details',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'value', type: 'text', required: true },
          ],
        },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'sortOrder', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
