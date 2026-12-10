import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { fields as formFields, formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { searchPlugin } from '@payloadcms/plugin-search'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig, type Block, type Field } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { isEditorOrAdmin, anyone, authenticated } from './access'
import { allBlocks } from './blocks'
import { Categories } from './collections/Categories'
import { Locations } from './collections/Locations'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Users } from './collections/Users'
import { Footer } from './globals/Footer'
import { Header } from './globals/Header'
import { SiteSettings } from './globals/SiteSettings'
import { revalidateSiteAfterChange } from './hooks/revalidate'

const filename = fileURLToPath(import.meta.url)

/** Form-builder text-like fields have no placeholder; the source forms use them. */
const placeholderField: Field = { name: 'placeholder', type: 'text', label: 'Placeholder' }
const withPlaceholder = (block: unknown): Block => {
  const base = block as Block
  return { ...base, fields: [...base.fields, placeholderField] }
}
const sharedDir = path.dirname(filename)

type SiteIdentity = { name: string; cmsName: string; databaseFile: string }

export function createPayloadConfig({ sourceDir, siteIdentity }: { sourceDir: string; siteIdentity: SiteIdentity }) {
  if (!process.env.PAYLOAD_SECRET) {
    throw new Error('PAYLOAD_SECRET is required. Copy .env.example to .env and set a random value.')
  }

  return buildConfig({
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL || undefined,
    admin: {
      user: Users.slug,
      importMap: { baseDir: sourceDir },
      meta: { titleSuffix: ` | ${siteIdentity.cmsName}` },
      livePreview: {
        collections: ['pages', 'posts'],
      },
    },
    blocks: allBlocks,
    collections: [Pages, Posts, Media, Categories, Locations, Users],
    globals: [Header, Footer, SiteSettings],
    editor: lexicalEditor(),
    secret: process.env.PAYLOAD_SECRET,
    typescript: { outputFile: path.resolve(sharedDir, 'payload-types.ts') },
    db: sqliteAdapter({
      client: { url: process.env.DATABASE_URL || `file:./${siteIdentity.databaseFile}` },
    }),
    jobs: {
      autoRun: [{ cron: '* * * * *', queue: 'default' }],
    },
    sharp,
    plugins: [
      formBuilderPlugin({
        fields: {
          payment: false,
          country: false,
          state: false,
          message: true,
          text: withPlaceholder(formFields.text),
          email: withPlaceholder(formFields.email),
          textarea: withPlaceholder(formFields.textarea),
        },
        formOverrides: {
          admin: { group: 'Forms' },
          access: { read: anyone, create: isEditorOrAdmin, update: isEditorOrAdmin, delete: isEditorOrAdmin },
          hooks: { afterChange: [revalidateSiteAfterChange] },
          fields: ({ defaultFields }) => [
            ...defaultFields,
            {
              name: 'slug',
              type: 'text',
              unique: true,
              index: true,
              admin: { position: 'sidebar', description: 'Stable identifier used by the seed and integrations.' },
            },
            {
              name: 'description',
              type: 'textarea',
              admin: { description: 'Shown under the form heading on the site.' },
            },
            {
              name: 'honeypotEnabled',
              type: 'checkbox',
              defaultValue: true,
              label: 'Enable honeypot spam trap',
              admin: { position: 'sidebar' },
            },
          ],
        },
        formSubmissionOverrides: {
          admin: { group: 'Forms' },
          access: { read: authenticated, update: () => false, delete: isEditorOrAdmin },
        },
      }),
      redirectsPlugin({
        collections: ['pages', 'posts'],
        redirectTypes: ['301', '302', '307', '308'],
        overrides: {
          admin: { group: 'Site' },
          access: { read: anyone, create: isEditorOrAdmin, update: isEditorOrAdmin, delete: isEditorOrAdmin },
          hooks: { afterChange: [revalidateSiteAfterChange] },
        },
      }),
      seoPlugin({
        generateTitle: ({ doc }) => `${(doc as { title?: string })?.title ?? ''} | ${siteIdentity.name}`,
        generateURL: ({ doc, collectionConfig }) => {
          const base = process.env.NEXT_PUBLIC_SERVER_URL ?? ''
          const record = doc as { path?: string; slug?: string }
          return collectionConfig?.slug === 'posts' ? `${base}/blog/${record.slug ?? ''}` : `${base}${record.path ?? '/'}`
        },
      }),
      searchPlugin({
        collections: ['pages', 'posts'],
        defaultPriorities: { pages: 10, posts: 20 },
        searchOverrides: {
          admin: { group: 'Site' },
          fields: ({ defaultFields }) => [
            ...defaultFields,
            { name: 'path', type: 'text', admin: { readOnly: true } },
            { name: 'excerpt', type: 'textarea', admin: { readOnly: true } },
          ],
        },
        beforeSync: ({ originalDoc, searchDoc, collectionSlug }) => ({
          ...searchDoc,
          path: collectionSlug === 'posts' ? `/blog/${originalDoc.slug}` : originalDoc.path,
          excerpt: originalDoc.excerpt ?? originalDoc.meta?.description ?? '',
        }),
      }),
    ],
  })
}
