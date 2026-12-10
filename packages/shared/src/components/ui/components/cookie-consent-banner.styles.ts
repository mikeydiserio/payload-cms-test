import styled, { keyframes } from 'styled-components';

const enter = keyframes`
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Root = styled.div`
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  z-index: 30;
  display: flex;
  justify-content: center;
  padding: 0 1rem max(1rem, env(safe-area-inset-bottom));
  pointer-events: none;
`;

export const Panel = styled.div`
  pointer-events: auto;
  box-sizing: border-box;
  width: 100%;
  max-width: 60rem;
  max-height: calc(100svh - 2rem);
  overflow-y: auto;
  padding: 1rem 1.25rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.foreground};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  font-size: 0.875rem;
  line-height: 1.5;
  animation: ${enter} 200ms ease-out both;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
`;

export const Copy = styled.div`
  flex: 1 1 22rem;
  min-width: 0;
`;

export const Title = styled.h2`
  margin: 0 0 0.25rem;
  font-size: 1rem;
  font-weight: 600;
  text-wrap: balance;
`;

export const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.mutedForeground};
  text-wrap: pretty;
`;

export const PolicyLink = styled.a`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const ActionButton = styled.button<{ $variant: 'primary' | 'outline' | 'ghost' }>`
  min-height: 2.75rem;
  padding: 0 1rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid
    ${({ theme, $variant }) => ($variant === 'outline' ? theme.colors.borderStrong : 'transparent')};
  background: ${({ theme, $variant }) => ($variant === 'primary' ? theme.colors.primary : 'transparent')};
  color: ${({ theme, $variant }) =>
    $variant === 'primary' ? theme.colors.primaryForeground : theme.colors.foreground};
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 150ms ease;

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  ${({ $variant }) => ($variant === 'ghost' ? 'text-decoration: underline; text-underline-offset: 2px;' : '')}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const Preferences = styled.fieldset`
  margin: 1rem 0 0;
  padding: 1rem 0 0;
  border: 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: grid;
  gap: 0.75rem;
`;

export const PreferencesLegend = styled.legend`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

export const Category = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
`;

export const CategoryText = styled.div`
  min-width: 0;
`;

export const CategoryLabel = styled.label`
  display: block;
  font-weight: 600;
`;

export const CategoryHint = styled.p`
  margin: 0.125rem 0 0;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

export const PreferencesFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  padding-top: 0.25rem;
`;

export const SettingsButton = styled.button`
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration: inherit;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`;
