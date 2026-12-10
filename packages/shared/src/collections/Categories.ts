import type { CollectionConfig } from 'payload'
import { anyone, isEditorOrAdmin } from '../access/index'

/** Blog taxonomies. The source has CATEGORY and TAG kinds in one table; kept the same here. */
export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Taxonomy', plural: 'Taxonomies' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'kind', 'slug'],
    group: 'Blog',
  },
  access: {
    read: anyone,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: unknown) =>
        (typeof value === 'string' && /^[a-z0-9-]+$/.test(value)) || 'Lowercase letters, numbers and hyphens',
    },
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'category',
      options: [
        { label: 'Category', value: 'category' },
        { label: 'Tag', value: 'tag' },
      ],
    },
  ],
}
