'use client';

import { useEffect, type ReactNode } from 'react';
import { NobsThemeProvider, ToastProvider, TooltipProvider } from './ui/index';
import { captureUtmParams } from '../lib/site/utm';
import { StyledComponentsRegistry } from './StyledRegistry';

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    captureUtmParams();
  }, []);

  return (
    <StyledComponentsRegistry>
      <NobsThemeProvider mode="light">
        <TooltipProvider>
          <ToastProvider>{children}</ToastProvider>
        </TooltipProvider>
      </NobsThemeProvider>
    </StyledComponentsRegistry>
  );
}
