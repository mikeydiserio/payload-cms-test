'use client';

import * as LabelPrimitive from '@radix-ui/react-label';
import styled from 'styled-components';

export const Label = styled(LabelPrimitive.Root)`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.foreground};
  user-select: none;
`;

export const Input = styled.input<{ $hasError?: boolean }>`
  display: block;
  width: 100%;
  height: 36px;
  padding: 0 12px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.foreground};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.destructive : theme.colors.borderStrong)};
  border-radius: ${({ theme }) => theme.radii.md};
  transition: border-color 140ms ease, box-shadow 140ms ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.mutedForeground};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.colors.destructive : theme.colors.ring};
    box-shadow: 0 0 0 2px
      ${({ theme, $hasError }) =>
        `color-mix(in srgb, ${$hasError ? theme.colors.destructive : theme.colors.ring} 18%, transparent)`};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }
`;

export const Textarea = styled.textarea<{ $hasError?: boolean }>`
  display: block;
  width: 100%;
  min-height: 84px;
  padding: 10px 12px;
  font-size: 13px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.foreground};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.destructive : theme.colors.borderStrong)};
  border-radius: ${({ theme }) => theme.radii.md};
  resize: vertical;
  transition: border-color 140ms ease, box-shadow 140ms ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.mutedForeground};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.colors.destructive : theme.colors.ring};
    box-shadow: 0 0 0 2px
      ${({ theme, $hasError }) =>
        `color-mix(in srgb, ${$hasError ? theme.colors.destructive : theme.colors.ring} 18%, transparent)`};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }
`;

export const NativeSelect = styled.select<{ $hasError?: boolean }>`
  display: block;
  width: 100%;
  height: 36px;
  padding: 0 10px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.foreground};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.destructive : theme.colors.borderStrong)};
  border-radius: ${({ theme }) => theme.radii.md};
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.colors.destructive : theme.colors.ring};
    box-shadow: 0 0 0 2px
      ${({ theme, $hasError }) =>
        `color-mix(in srgb, ${$hasError ? theme.colors.destructive : theme.colors.ring} 18%, transparent)`};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }
`;

export const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const HelperText = styled.span<{ $error?: boolean }>`
  font-size: 12px;
  color: ${({ theme, $error }) =>
    $error ? theme.colors.destructive : theme.colors.mutedForeground};
`;
