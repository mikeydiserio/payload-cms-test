import type { Field } from 'payload'

const spacing = ['default', 'none', 'sm', 'md', 'lg', 'xl'] as const

/**
 * Short enum names (`enum_<table>_p_<suffix>`). Without them, presentation selects on
 * blocks with long slugs exceed the 63-character identifier limit Payload enforces.
 */
const enumName = (suffix: string) => ({ tableName }: { tableName?: string }) => `enum_${tableName ?? 'block'}_p_${suffix}`

/**
 * Per-block presentation overrides. Mirrors `blockPresentationSchema` from the
 * nobs-cms source so seeded layouts keep their spacing and visibility rules.
 */
export const presentationField: Field = {
  name: 'presentation',
  type: 'group',
  label: 'Presentation',
  admin: {
    description: 'Optional layout overrides for this block. Leave on "default" to use the design system.',
  },
  fields: [
    {
      name: 'variant',
      type: 'select',
      label: 'Visual style',
      enumName: enumName('style'),
      options: [
        { label: 'Standard', value: 'default' },
        { label: 'Tinted', value: 'tinted' },
        { label: 'Compact', value: 'compact' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'customId',
          type: 'text',
          label: 'HTML ID',
          validate: (value: string | null | undefined) =>
            !value || /^[A-Za-z0-9_-]{1,80}$/.test(value) || 'Letters, numbers, hyphens and underscores only',
        },
        {
          name: 'customClassName',
          type: 'text',
          label: 'CSS class names',
          validate: (value: string | null | undefined) =>
            !value || /^[A-Za-z0-9_ -]{1,160}$/.test(value) || 'Letters, numbers, spaces, hyphens and underscores only',
        },
        { name: 'ariaLabel', type: 'text', label: 'Accessible label' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'textAlign', type: 'select', enumName: enumName('ta'), options: ['default', 'left', 'center', 'right'] },
        { name: 'contentWidth', type: 'select', enumName: enumName('cw'), options: ['default', 'narrow', 'normal', 'wide', 'full'] },
        { name: 'borderRadius', type: 'select', enumName: enumName('br'), options: ['default', 'none', 'sm', 'md', 'lg', 'xl'] },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'textColor', type: 'text', label: 'Text colour (CSS)' },
        { name: 'backgroundColor', type: 'text', label: 'Background colour (CSS)' },
        { name: 'backgroundGradient', type: 'text', label: 'Background gradient (CSS)' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'paddingTop', type: 'select', enumName: enumName('pt'), options: [...spacing] },
        { name: 'paddingBottom', type: 'select', enumName: enumName('pb'), options: [...spacing] },
        { name: 'paddingX', type: 'select', enumName: enumName('px'), options: ['default', 'none', 'sm', 'md', 'lg'] },
        { name: 'marginTop', type: 'select', enumName: enumName('mt'), options: [...spacing] },
        { name: 'marginBottom', type: 'select', enumName: enumName('mb'), options: [...spacing] },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'hideOnMobile', type: 'checkbox' },
        { name: 'hideOnTablet', type: 'checkbox' },
        { name: 'hideOnDesktop', type: 'checkbox' },
      ],
    },
  ],
}
