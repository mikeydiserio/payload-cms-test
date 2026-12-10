import type { Field, GroupField } from 'payload'
import { href } from '../blocks/fields'

/**
 * Navigation link: either a reference to a Page/Post (URL follows the document if its
 * path changes) or a custom URL (anchors like `/#what-we-do`, external sites, PDFs).
 */
export function linkGroup({ name = 'link', withLabel = true }: { name?: string; withLabel?: boolean } = {}): GroupField {
  const fields: Field[] = [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'radio',
          defaultValue: 'reference',
          admin: { layout: 'horizontal', width: '50%' },
          options: [
            { label: 'Internal page', value: 'reference' },
            { label: 'Custom URL', value: 'custom' },
          ],
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Open in new tab',
          admin: { width: '50%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      name: 'reference',
      type: 'relationship',
      relationTo: ['pages', 'posts'],
      maxDepth: 1,
      admin: { condition: (_, sibling) => sibling?.type === 'reference' },
    },
    {
      ...(href('url', 'URL') as Field & { name: string }),
      admin: { condition: (_: unknown, sibling: { type?: string } | undefined) => sibling?.type === 'custom' },
    } as Field,
  ]
  if (withLabel) fields.unshift({ name: 'label', type: 'text', required: true })
  return { name, type: 'group', fields, admin: { hideGutter: true } }
}
