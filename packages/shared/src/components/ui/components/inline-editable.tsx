'use client';

/**
 * Passive port of @nobs-cms/ui `inline-editable`.
 *
 * The source package shipped an in-page editing system for its custom content studio. In this app
 * Payload's admin + live preview replaces that, so every export here renders exactly what the
 * source rendered when inline editing was disabled (no context value / `enabled: false`):
 *   - InlineText        -> `<>{value}</>`
 *   - InlineImage       -> `<>{children}</>`
 *   - InlineImageButton -> `null`
 *   - useInlineEdit     -> `null`
 *   - isInlineFieldVisible(ctx, field, hasValue) -> `hasValue`
 * Types and prop signatures are kept identical so ported components compile unchanged.
 */

import type { ReactNode } from 'react';

export interface InlineImagePickRequest {
  fieldPath: string;
  altFieldPath?: string;
  currentAlt?: string;
  label?: string;
}

export interface InlineEditContextValue {
  enabled: boolean;
  isBlockSelected: boolean;
  activeField?: string | null;
  setActiveField?: (field: string | null) => void;
  updateField: (fieldPath: string, value: string) => void;
  requestImagePick?: (request: InlineImagePickRequest) => void;
  selectBlock?: () => void;
}

export interface InlineEditProviderProps {
  value: InlineEditContextValue | null;
  children: ReactNode;
}

export function InlineEditProvider({ children }: InlineEditProviderProps) {
  return <>{children}</>;
}

export function useInlineEdit(): InlineEditContextValue | null {
  return null;
}

export function isInlineFieldVisible(
  _ctx: InlineEditContextValue | null,
  _field: string,
  hasValue: boolean
): boolean {
  return hasValue;
}

export interface InlineTextProps {
  field: string;
  value: string;
  label?: string;
  placeholder?: string;
  multiline?: boolean;
  className?: string;
}

export function InlineText(props: InlineTextProps) {
  return <>{props.value}</>;
}

export interface InlineImageProps {
  field: string;
  altField?: string;
  currentAlt?: string;
  label?: string;
  fill?: boolean;
  borderRadius?: string;
  children: ReactNode;
}

export function InlineImage({ children }: InlineImageProps) {
  return <>{children}</>;
}

export interface InlineImageButtonProps {
  field: string;
  altField?: string;
  currentAlt?: string;
  label?: string;
  position?: 'top-right' | 'bottom-right';
}

export function InlineImageButton(_props: InlineImageButtonProps) {
  return null;
}
