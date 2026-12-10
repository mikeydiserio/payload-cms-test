import type { GlobalConfig } from 'payload'
import { anyone, isEditorOrAdmin } from '../access/index'
import { href } from '../blocks/fields'
import { linkGroup } from '../fields/link'
import { revalidateSite } from '../hooks/revalidate'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  admin: { group: 'Site' },
  access: { read: anyone, update: isEditorOrAdmin },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact',
          fields: [
            { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Falls back to the header logo.' } },
            { name: 'address', type: 'text' },
            { type: 'row', fields: [{ name: 'phoneDisplay', type: 'text' }, href('phoneHref', 'Phone link')] },
            { name: 'email', type: 'text' },
          ],
        },
        {
          label: 'Links',
          fields: [
            { name: 'aboutHeading', type: 'text', defaultValue: 'About' },
            { name: 'aboutLinks', type: 'array', fields: [linkGroup()] },
            { name: 'socialHeading', type: 'text', defaultValue: 'Follow Us On Socials' },
            {
              name: 'socialLinks',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true, admin: { description: 'Platform name, e.g. LinkedIn' } },
                    { name: 'mark', type: 'text', required: true, maxLength: 8, admin: { description: 'Short glyph, e.g. in' } },
                    href('href', 'URL'),
                  ],
                },
              ],
            },
            {
              name: 'bottomLinks',
              type: 'array',
              label: 'Bottom bar links',
              fields: [linkGroup()],
            },
          ],
        },
        {
          label: 'Acknowledgement & brands',
          fields: [
            { name: 'acknowledgementText', type: 'textarea' },
            { name: 'showBrands', type: 'checkbox', defaultValue: true },
            {
              name: 'brands',
              type: 'array',
              admin: { condition: (_, sibling) => Boolean(sibling?.showBrands) },
              fields: [
                {
                  type: 'row',
                  fields: [{ name: 'name', type: 'text', required: true }, href('href', 'Website')],
                },
              ],
            },
            { name: 'copyrightText', type: 'text', admin: { description: 'Defaults to "© <year> <site name>".' } },
          ],
        },
      ],
    },
  ],
}
