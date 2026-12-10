/**
 * Local stand-ins for the `@nobs-cms/shared` types used by the copied source data
 * modules in this folder. Shapes match `packages/shared/src/layout.ts`
 * (`LayoutBlockNode`, `BlockPresentationSettings`) and `packages/shared/src/settings.ts`
 * (`NavigationItem`) in the nobs-cms repo.
 */

export interface BlockPresentationSettings {
  variant?: 'default' | 'tinted' | 'compact'
  customId?: string
  customClassName?: string
  textAlign?: 'default' | 'left' | 'center' | 'right'
  contentWidth?: 'default' | 'narrow' | 'normal' | 'wide' | 'full'
  textColor?: string
  backgroundColor?: string
  backgroundGradient?: string
  paddingTop?: 'default' | 'none' | 'sm' | 'md' | 'lg' | 'xl'
  paddingBottom?: 'default' | 'none' | 'sm' | 'md' | 'lg' | 'xl'
  paddingX?: 'default' | 'none' | 'sm' | 'md' | 'lg'
  marginTop?: 'default' | 'none' | 'sm' | 'md' | 'lg' | 'xl'
  marginBottom?: 'default' | 'none' | 'sm' | 'md' | 'lg' | 'xl'
  borderRadius?: 'default' | 'none' | 'sm' | 'md' | 'lg' | 'xl'
  hideOnMobile?: boolean
  hideOnTablet?: boolean
  hideOnDesktop?: boolean
  ariaLabel?: string
}

export interface LayoutBlockNode {
  id: string
  component: string
  props: Record<string, unknown>
  children?: Record<string, LayoutBlockNode[]>
  presentation?: BlockPresentationSettings
}

export interface NavigationItem {
  id: string
  label: string
  href: string
  openInNewTab: boolean
  parentId?: string
}

/** Source `FormSchemaDefinition` subset used by the demo forms (`packages/shared/src/forms.ts`). */
export interface SourceFormField {
  id: string
  name: string
  label: string
  type: 'text' | 'email' | 'textarea' | 'select'
  required: boolean
  placeholder?: string
  options?: Array<{ label: string; value: string }>
  validation?: { minLength?: number; maxLength?: number }
}

export interface FormSchemaDefinition {
  version: 1
  submitLabel: string
  successMessage: string
  honeypotEnabled: boolean
  fields: SourceFormField[]
}
