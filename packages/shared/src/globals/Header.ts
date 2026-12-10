import type { GlobalConfig } from 'payload'
import { anyone, isEditorOrAdmin } from '../access/index'
import { href } from '../blocks/fields'
import { linkGroup } from '../fields/link'
import { revalidateSite } from '../hooks/revalidate'

/**
 * Site header: logo, phone, CTA and the primary navigation.
 * The source stores navigation as a flat list with `parentId`; here it is a nested
 * array (`navItems` → `submenu` → `subItems`), which is how editors see it in the admin.
 */
export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header & navigation',
  admin: { group: 'Site' },
  access: { read: anyone, update: isEditorOrAdmin },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Navigation',
          fields: [
            {
              name: 'navItems',
              type: 'array',
              label: 'Primary navigation',
              admin: { initCollapsed: true, components: { RowLabel: '/components/admin/nav-row-label#NavRowLabel' } },
              fields: [
                linkGroup(),
                {
                  name: 'submenu',
                  type: 'array',
                  label: 'Submenu',
                  admin: { initCollapsed: true, components: { RowLabel: '/components/admin/nav-row-label#NavRowLabel' } },
                  fields: [
                    linkGroup(),
                    {
                      name: 'subItems',
                      type: 'array',
                      label: 'Sub-submenu',
                      admin: { initCollapsed: true, components: { RowLabel: '/components/admin/nav-row-label#NavRowLabel' } },
                      fields: [linkGroup()],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Branding & actions',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Falls back to the IntoWork logo.' } },
                { name: 'logoAlt', type: 'text', label: 'Logo alternative text' },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'phoneLabel', type: 'text', defaultValue: 'Call Us' },
                { name: 'phoneDisplay', type: 'text', defaultValue: '1300 99 WORK (9675)' },
                href('phoneHref', 'Phone link'),
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'ctaLabel', type: 'text', defaultValue: 'Contact Us' },
                href('ctaHref', 'CTA URL'),
                { name: 'ctaOpenInNewTab', type: 'checkbox', label: 'Open CTA in new tab' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
