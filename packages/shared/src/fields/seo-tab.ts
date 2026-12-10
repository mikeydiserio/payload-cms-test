import type { Tab } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

/** SEO tab built from @payloadcms/plugin-seo fields, plus the source CMS's canonical / noindex options. */
export const seoTab: Tab = {
  name: 'meta',
  label: 'SEO',
  fields: [
    OverviewField({ titlePath: 'meta.title', descriptionPath: 'meta.description', imagePath: 'meta.image' }),
    MetaTitleField({ hasGenerateFn: true }),
    MetaImageField({ relationTo: 'media' }),
    MetaDescriptionField({}),
    PreviewField({ hasGenerateFn: true, titlePath: 'meta.title', descriptionPath: 'meta.description' }),
    {
      name: 'canonicalUrl',
      type: 'text',
      label: 'Canonical URL',
      validate: (value: unknown) =>
        !value || (typeof value === 'string' && /^https?:\/\/\S+$/i.test(value)) || 'Must be an http(s) URL',
    },
    { name: 'noIndex', type: 'checkbox', label: 'Hide from search engines (noindex)' },
  ],
}
