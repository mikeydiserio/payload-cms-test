/**
 * The two `@nobs-cms/shared` helpers the copied source modules import.
 * `intoworkBrands` is the verbatim copy already ported to `src/lib/shared`;
 * `createBrandSlides` is copied from `packages/shared/src/page-editor-blocks.ts`
 * (kept here so the seed does not pull in the zod-based page-editor module).
 */
import { intoworkBrands } from '@payload-cms/shared/lib/shared/intowork-brands'
import type { LayoutBlockNode } from '@payload-cms/shared/seed/types'

export { intoworkBrands }

export function createBrandSlides(parentId: string): LayoutBlockNode[] {
  return intoworkBrands.map(({ slug, name, description, imageUrl }) => ({
    id: `${parentId}-brand-${slug}`,
    component: 'brandTile',
    props: { name, description, logoUrl: imageUrl, ctaLabel: 'Learn more', ctaHref: `/intoworkgroup/${slug}/` },
  }))
}
