import { describe, expect, it } from 'vitest'
import type { Form } from '@payload-cms/shared/payload-types'
import { lexicalToPlainText, toPublicForm } from '@payload-cms/shared/lib/payload/forms'
import { safePreviewPath } from '@payload-cms/shared/lib/payload/preview'
import { buildSnippet } from '@payload-cms/shared/lib/payload/search'
import { isSafeExtensionEndpoint } from '@payload-cms/shared/lib/shared'

const paragraph = (text: string) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: [{ type: 'paragraph', version: 1, children: [{ type: 'text', version: 1, text }] }],
  },
})

describe('safePreviewPath', () => {
  it('keeps same-site paths and query strings', () => {
    expect(safePreviewPath('/about-us')).toBe('/about-us')
    expect(safePreviewPath('/blog/post?x=1')).toBe('/blog/post?x=1')
  })

  it.each(['//evil.com', 'https://evil.com', '/\\evil.com', 'javascript:alert(1)', '', null])(
    'rejects %s',
    (value) => {
      expect(safePreviewPath(value)).toBe('/')
    },
  )
})

describe('buildSnippet', () => {
  it('highlights every case-insensitive match', () => {
    expect(buildSnippet('Apprentice support for apprentices', 'apprentice')).toEqual([
      { text: 'Apprentice', highlighted: true },
      { text: ' support for ', highlighted: false },
      { text: 'apprentice', highlighted: true },
      { text: 's', highlighted: false },
    ])
  })

  it('treats regex characters in the query literally', () => {
    expect(buildSnippet('a+b', 'a+')).toEqual([
      { text: 'a+', highlighted: true },
      { text: 'b', highlighted: false },
    ])
  })
})

describe('isSafeExtensionEndpoint', () => {
  it('accepts the source extension path and Payload collection endpoints', () => {
    expect(isSafeExtensionEndpoint('/api/v1/extensions/directory/items')).toBe(true)
    expect(isSafeExtensionEndpoint('/api/locations/feed')).toBe(true)
  })

  it('rejects traversal and absolute URLs', () => {
    expect(isSafeExtensionEndpoint('/api/../admin')).toBe(false)
    expect(isSafeExtensionEndpoint('https://evil.com/api/x')).toBe(false)
    expect(isSafeExtensionEndpoint('/api//x')).toBe(false)
  })
})

describe('toPublicForm', () => {
  it('maps form-builder blocks to the FormBlock shape', () => {
    const form = {
      id: 7,
      title: 'Contact Us',
      slug: 'contact-us',
      description: 'Demo contact form.',
      honeypotEnabled: true,
      submitButtonLabel: 'Send Message',
      confirmationType: 'message',
      confirmationMessage: paragraph('Thanks!'),
      fields: [
        { blockType: 'text', name: 'fullName', label: 'Full Name', required: true, placeholder: 'Jane Doe', id: 'a' },
        {
          blockType: 'select',
          name: 'topic',
          label: 'Topic',
          required: true,
          options: [{ label: 'General', value: 'general', id: 'o' }],
          id: 'b',
        },
        { blockType: 'message', message: paragraph('Fields marked * are required.'), id: 'c' },
      ],
      updatedAt: '',
      createdAt: '',
    } as unknown as Form

    const result = toPublicForm(form)
    expect(result).toMatchObject({
      id: 7,
      slug: 'contact-us',
      name: 'Contact Us',
      description: 'Demo contact form.',
      submitLabel: 'Send Message',
      successMessage: 'Thanks!',
      honeypotEnabled: true,
    })
    expect(result.fields.map((field) => field.type)).toEqual(['text', 'select', 'message'])
    expect(result.fields[1]?.options).toEqual([{ label: 'General', value: 'general' }])
    expect(result.fields[2]?.text).toBe('Fields marked * are required.')
  })

  it('flattens Lexical to plain text', () => {
    expect(lexicalToPlainText(paragraph('Hello'))).toBe('Hello')
    expect(lexicalToPlainText(null)).toBe('')
  })
})
