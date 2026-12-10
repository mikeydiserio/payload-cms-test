import type { Form } from '../../payload-types'

/**
 * The client-side form shape the ported FormBlock renders. Built on the server
 * from a Payload form-builder document, so the browser never needs to fetch
 * the form definition (the source fetched `/api/v1/forms/slug/:slug`).
 */
export interface PublicFormField {
  id: string
  name: string
  label: string
  type: 'text' | 'email' | 'textarea' | 'select' | 'checkbox' | 'number' | 'message'
  required: boolean
  placeholder?: string
  defaultValue?: string | number | boolean
  options?: Array<{ label: string; value: string }>
  /** Plain text for `message` blocks. */
  text?: string
}

export interface PublicForm {
  id: number
  slug: string
  name: string
  description: string
  submitLabel: string
  successMessage: string
  redirectUrl?: string
  honeypotEnabled: boolean
  fields: PublicFormField[]
}

interface LexicalNode {
  text?: unknown
  children?: unknown
  type?: unknown
}

/** Flattens Lexical JSON to plain text, one paragraph per line. */
export function lexicalToPlainText(value: unknown): string {
  const root = (value as { root?: LexicalNode } | null | undefined)?.root
  if (!root) return ''
  const walk = (node: LexicalNode): string => {
    if (typeof node.text === 'string') return node.text
    const children = Array.isArray(node.children) ? (node.children as LexicalNode[]) : []
    const joined = children.map(walk).join('')
    return node.type === 'paragraph' || node.type === 'heading' ? `${joined}\n` : joined
  }
  return walk(root).trim()
}

type FormFieldBlock = NonNullable<Form['fields']>[number]

function toField(block: FormFieldBlock, index: number): PublicFormField | null {
  const id = block.id || `field-${index}`
  if (block.blockType === 'message') {
    const text = lexicalToPlainText(block.message)
    return text ? { id, name: `message-${index}`, label: '', type: 'message', required: false, text } : null
  }
  const base = {
    id,
    name: block.name,
    label: block.label || block.name,
    required: Boolean(block.required),
  }
  switch (block.blockType) {
    case 'select':
      return {
        ...base,
        type: 'select',
        placeholder: block.placeholder ?? undefined,
        defaultValue: block.defaultValue ?? undefined,
        options: (block.options ?? []).map(({ label, value }) => ({ label, value })),
      }
    case 'checkbox':
      return { ...base, type: 'checkbox', defaultValue: block.defaultValue ?? undefined }
    case 'number':
      return { ...base, type: 'number', defaultValue: block.defaultValue ?? undefined }
    case 'email':
      return { ...base, type: 'email', placeholder: block.placeholder ?? undefined }
    case 'textarea':
    case 'text':
      return {
        ...base,
        type: block.blockType,
        placeholder: block.placeholder ?? undefined,
        defaultValue: block.defaultValue ?? undefined,
      }
    default:
      return null
  }
}

export function toPublicForm(form: Form): PublicForm {
  const extra = form as Form & { slug?: string | null; description?: string | null; honeypotEnabled?: boolean | null }
  return {
    id: form.id,
    slug: extra.slug || String(form.id),
    name: form.title,
    description: extra.description ?? '',
    submitLabel: form.submitButtonLabel || 'Submit',
    successMessage: lexicalToPlainText(form.confirmationMessage) || 'Thank you.',
    redirectUrl: form.confirmationType === 'redirect' ? form.redirect?.url : undefined,
    honeypotEnabled: extra.honeypotEnabled !== false,
    fields: (form.fields ?? []).flatMap((block, index) => {
      const field = toField(block, index)
      return field ? [field] : []
    }),
  }
}
