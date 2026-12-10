import type { FormSchemaDefinition } from '@payload-cms/shared/seed/types'

/** Copied from nobs-cms `intowork-demo-backend/src/db/seed.ts` (`contactSchema`, `innerNorthSchema`). */
export const sourceForms: Array<{ name: string; slug: string; description: string; schema: FormSchemaDefinition }> = [
  {
    name: 'Contact Us',
    slug: 'contact-us',
    description: 'Demo contact form for Interact Australia.',
    schema: {
      version: 1,
      submitLabel: 'Send Message',
      successMessage: 'Thank you. Your message was recorded by the demo.',
      honeypotEnabled: true,
      fields: [
        { id: 'f-name', name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Jane Doe' },
        { id: 'f-email', name: 'email', label: 'Work Email', type: 'email', required: true, placeholder: 'jane@company.com' },
        {
          id: 'f-topic',
          name: 'topic',
          label: 'Topic',
          type: 'select',
          required: true,
          options: [
            { label: 'General Inquiry', value: 'general' },
            { label: 'Disability and community supports', value: 'migration' },
            { label: 'Employment and support', value: 'enterprise' },
          ],
        },
        {
          id: 'f-message',
          name: 'message',
          label: 'Message',
          type: 'textarea',
          required: true,
          placeholder: 'How can we help?',
          validation: { minLength: 10, maxLength: 2000 },
        },
      ],
    },
  },
  {
    name: 'Enquiry Form',
    slug: 'inner-north-enquiry',
    description: 'Enquiry form for the Inner North Community Foundation initiative.',
    schema: {
      version: 1,
      submitLabel: 'Submit',
      successMessage: 'Thank you. Your enquiry has been received.',
      honeypotEnabled: true,
      fields: [
        { id: 'in-first-name', name: 'firstname', label: 'First name', type: 'text', required: true, placeholder: 'First name' },
        { id: 'in-last-name', name: 'lastname', label: 'Last name', type: 'text', required: true, placeholder: 'Last name' },
        { id: 'in-phone', name: 'phonenumber', label: 'Phone number', type: 'text', required: true, placeholder: 'Phone number' },
        { id: 'in-email', name: 'email', label: 'Your email', type: 'email', required: true, placeholder: 'Your email' },
        { id: 'in-company', name: 'company', label: 'Company', type: 'text', required: true, placeholder: 'Company' },
        { id: 'in-address', name: 'address', label: 'Address', type: 'text', required: true, placeholder: 'Address' },
        { id: 'in-postcode', name: 'postcode', label: 'Postcode', type: 'text', required: true, placeholder: 'Postcode' },
        { id: 'in-state', name: 'state', label: 'State', type: 'text', required: true, placeholder: 'State' },
        {
          id: 'in-message',
          name: 'message',
          label: 'Your message',
          type: 'textarea',
          required: false,
          placeholder: 'Your message',
          validation: { maxLength: 2000 },
        },
      ],
    },
  },
]
