import { z } from 'zod';
import { isReservedRoutePath, normalizePageSlug } from './env';
import { contentLayoutDocumentSchema, seoMetadataSchema } from './layout';

export const contentTypeSchema = z.enum(['PAGE', 'POST', 'CUSTOM']);
export type ContentType = z.infer<typeof contentTypeSchema>;

export const contentStatusSchema = z.enum([
  'DRAFT',
  'IN_REVIEW',
  'SCHEDULED',
  'PUBLISHED',
  'ARCHIVED',
]);
export type ContentStatus = z.infer<typeof contentStatusSchema>;

export const taxonomyKindSchema = z.enum(['CATEGORY', 'TAG']);
export type TaxonomyKind = z.infer<typeof taxonomyKindSchema>;

export const contentSlugSchema = z.string().min(1).max(200)
  .regex(/^[a-z0-9_/-]+$/, 'Slug may only contain lowercase letters, numbers, hyphens, underscores, and slashes')
  .refine(
    (slug) => slug.split('/').every((segment) => /[a-z0-9]/.test(segment)),
    'Every slug segment must contain at least one letter or number'
  )
  .transform(normalizePageSlug);

function validateContentSlug(input: { slug?: string; type?: ContentType }, context: z.RefinementCtx) {
  // For a slug-only patch, the caller checks the route against the stored content type.
  if (input.slug === undefined || input.type === undefined) return;
  if (input.type === 'PAGE' && isReservedRoutePath(input.slug)) {
    context.addIssue({ code: 'custom', path: ['slug'], message: 'Page slug conflicts with a reserved route' });
  }
  if (input.type !== 'PAGE' && input.slug.includes('/')) {
    context.addIssue({ code: 'custom', path: ['slug'], message: 'Only page slugs can contain slashes' });
  }
}

const contentInputFields = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  slug: contentSlugSchema.optional(),
  type: contentTypeSchema,
  customTypeKey: z.string().max(64).nullable().optional(),
  status: contentStatusSchema,
  excerpt: z.string().max(600).nullable().optional(),
  content: contentLayoutDocumentSchema,
  seo: seoMetadataSchema,
  featuredImageId: z.string().uuid().nullable().optional(),
  parentId: z.string().uuid().nullable().optional(),
  sortOrder: z.number().int(),
  scheduledAt: z.string().datetime().nullable().optional(),
  taxonomyIds: z.array(z.string().uuid()).optional(),
  changeSummary: z.string().max(300).optional(),
});
export const createContentInputSchema = contentInputFields.extend({
  type: contentTypeSchema.default('PAGE'),
  status: contentStatusSchema.default('DRAFT'),
  content: contentLayoutDocumentSchema.default({
    version: 1,
    layout: 'default',
    placeholders: { main: [] },
  }),
  seo: seoMetadataSchema.default({}),
  sortOrder: z.number().int().default(0),
}).superRefine(validateContentSlug);
export type CreateContentInput = z.infer<typeof createContentInputSchema>;

export const updateContentInputSchema = contentInputFields.partial().extend({
  createRevision: z.boolean().default(true),
}).superRefine(validateContentSlug);
export type UpdateContentInput = z.infer<typeof updateContentInputSchema>;

export const createTaxonomyInputSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(120).optional(),
  kind: taxonomyKindSchema,
  description: z.string().max(400).nullable().optional(),
  parentId: z.string().uuid().nullable().optional(),
});
export type CreateTaxonomyInput = z.infer<typeof createTaxonomyInputSchema>;

export const updateTaxonomyInputSchema = createTaxonomyInputSchema.partial();
export type UpdateTaxonomyInput = z.infer<typeof updateTaxonomyInputSchema>;
