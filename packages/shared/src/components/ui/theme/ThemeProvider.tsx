'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { createGlobalStyle, ThemeProvider as StyledThemeProvider } from 'styled-components';
import { darkTheme, lightTheme, type NobsTheme } from './tokens';

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends NobsTheme {}
}

const ThemeNestingContext = createContext(false);

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.foreground};
    font-family: ${({ theme }) => theme.fonts.sans};
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button, input, textarea, select {
    font-family: inherit;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  :where(a, button, input, textarea, select, summary, [tabindex]:not([tabindex='-1'])):focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }
`;

export interface NobsThemeProviderProps {
  mode?: 'light' | 'dark';
  globalStyles?: boolean;
  overrides?: Partial<NobsTheme['colors']>;
  children: ReactNode;
}

export function NobsThemeProvider({
  mode = 'light',
  globalStyles = true,
  overrides,
  children,
}: NobsThemeProviderProps) {
  const isNested = useContext(ThemeNestingContext);
  const overridesKey = overrides ? JSON.stringify(overrides) : '';

  const theme = useMemo<NobsTheme>(() => {
    const base = mode === 'dark' ? darkTheme : lightTheme;
    if (!overridesKey) return base;
    const parsedOverrides = JSON.parse(overridesKey) as Partial<NobsTheme['colors']>;
    return { ...base, colors: { ...base.colors, ...parsedOverrides } };
  }, [mode, overridesKey]);

  const shouldMountGlobalStyles = globalStyles && !isNested;

  return (
    <ThemeNestingContext.Provider value={true}>
      <StyledThemeProvider theme={theme}>
        {shouldMountGlobalStyles ? <GlobalStyles /> : null}
        {children}
      </StyledThemeProvider>
    </ThemeNestingContext.Provider>
  );
}
