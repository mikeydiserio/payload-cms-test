'use client';

import styled, { css, keyframes } from 'styled-components';
import * as SeparatorPrimitive from '@radix-ui/react-separator';

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

export const CardHeader = styled.div`
  padding: 20px 20px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.colors.foreground};
`;

export const CardDescription = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const CardContent = styled.div`
  padding: 0 20px 20px;
`;

export const CardFooter = styled.div`
  padding: 12px 20px 20px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
`;

export type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'info'
  | 'outline';

const badgeVariants: Record<BadgeVariant, ReturnType<typeof css>> = {
  default: css`
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primaryForeground};
    border-color: transparent;
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.surfaceMuted};
    color: ${({ theme }) => theme.colors.foreground};
    border-color: ${({ theme }) => theme.colors.border};
  `,
  success: css`
    background: ${({ theme }) => theme.colors.successBg};
    color: ${({ theme }) => theme.colors.successText};
    border-color: ${({ theme }) => theme.colors.successBorder};
  `,
  warning: css`
    background: ${({ theme }) => theme.colors.warningBg};
    color: ${({ theme }) => theme.colors.warningText};
    border-color: ${({ theme }) => theme.colors.warningBorder};
  `,
  destructive: css`
    background: ${({ theme }) => theme.colors.dangerBg};
    color: ${({ theme }) => theme.colors.dangerText};
    border-color: ${({ theme }) => theme.colors.dangerBorder};
  `,
  info: css`
    background: ${({ theme }) => theme.colors.infoBg};
    color: ${({ theme }) => theme.colors.infoText};
    border-color: ${({ theme }) => theme.colors.infoBorder};
  `,
  outline: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.foreground};
    border-color: ${({ theme }) => theme.colors.borderStrong};
  `,
};

export const Badge = styled.span<{ $variant?: BadgeVariant }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1px solid transparent;
  ${({ $variant = 'secondary' }) => badgeVariants[$variant]}
`;

export const Alert = styled.div.attrs<{ $variant?: 'info' | 'destructive' | 'success' | 'warning' }>(
  (props) => ({
    role: props.role ?? (props.$variant === 'destructive' ? 'alert' : 'status'),
  })
)<{ $variant?: 'info' | 'destructive' | 'success' | 'warning' }>`
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 13px;
  border: 1px solid
    ${({ theme, $variant }) => {
      if ($variant === 'destructive') return theme.colors.dangerBorder;
      if ($variant === 'success') return theme.colors.successBorder;
      if ($variant === 'warning') return theme.colors.warningBorder;
      return theme.colors.infoBorder;
    }};
  background: ${({ theme, $variant }) => {
    if ($variant === 'destructive') return theme.colors.dangerBg;
    if ($variant === 'success') return theme.colors.successBg;
    if ($variant === 'warning') return theme.colors.warningBg;
    return theme.colors.infoBg;
  }};
  color: ${({ theme, $variant }) => {
    if ($variant === 'destructive') return theme.colors.dangerText;
    if ($variant === 'success') return theme.colors.successText;
    if ($variant === 'warning') return theme.colors.warningText;
    return theme.colors.infoText;
  }};
`;

export const Separator = styled(SeparatorPrimitive.Root)`
  background: ${({ theme }) => theme.colors.border};
  &[data-orientation='horizontal'] {
    height: 1px;
    width: 100%;
  }
  &[data-orientation='vertical'] {
    width: 1px;
    height: 100%;
  }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
`;

export const Skeleton = styled.div<{ $height?: string; $width?: string }>`
  background: ${({ theme }) => theme.colors.surfaceMuted};
  border-radius: ${({ theme }) => theme.radii.md};
  height: ${({ $height = '18px' }) => $height};
  width: ${({ $width = '100%' }) => $width};
  animation: ${pulse} 1.6s ease-in-out infinite;
`;

export const Avatar = styled.div<{ $size?: number }>`
  width: ${({ $size = 32 }) => `${$size}px`};
  height: ${({ $size = 32 }) => `${$size}px`};
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryForeground};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
