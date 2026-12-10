export interface NobsTheme {
  colors: {
    background: string;
    foreground: string;
    surface: string;
    surfaceMuted: string;
    surfaceHover: string;
    border: string;
    borderStrong: string;
    primary: string;
    primaryForeground: string;
    primaryHover: string;
    accent: string;
    accentForeground: string;
    secondary: string;
    secondaryForeground: string;
    muted: string;
    mutedForeground: string;
    destructive: string;
    destructiveForeground: string;
    success: string;
    successForeground: string;
    successBg: string;
    successBorder: string;
    successText: string;
    warning: string;
    warningForeground: string;
    warningBg: string;
    warningBorder: string;
    warningText: string;
    dangerBg: string;
    dangerBorder: string;
    dangerText: string;
    infoBg: string;
    infoBorder: string;
    infoText: string;
    ring: string;
  };
  radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
  fonts: {
    sans: string;
    mono: string;
  };
  space: {
    1: string;
    2: string;
    3: string;
    4: string;
    5: string;
    6: string;
    8: string;
    10: string;
    12: string;
  };
}

export const lightTheme: NobsTheme = {
  colors: {
    background: '#ffffff',
    foreground: '#09090b',
    surface: '#ffffff',
    surfaceMuted: '#f4f4f5',
    surfaceHover: '#e4e4e7',
    border: '#e4e4e7',
    borderStrong: '#d4d4d8',
    primary: '#18181b',
    primaryForeground: '#fafafa',
    primaryHover: '#27272a',
    accent: '#2563eb',
    accentForeground: '#ffffff',
    secondary: '#f4f4f5',
    secondaryForeground: '#18181b',
    muted: '#f4f4f5',
    mutedForeground: '#71717a',
    destructive: '#dc2626',
    destructiveForeground: '#ffffff',
    success: '#16a34a',
    successForeground: '#ffffff',
    successBg: '#f0fdf4',
    successBorder: '#15803d',
    successText: '#166534',
    warning: '#d97706',
    warningForeground: '#ffffff',
    warningBg: '#fffbeb',
    warningBorder: '#b45309',
    warningText: '#92400e',
    dangerBg: '#fef2f2',
    dangerBorder: '#dc2626',
    dangerText: '#991b1b',
    infoBg: '#eff6ff',
    infoBorder: '#2563eb',
    infoText: '#1e40af',
    ring: '#2563eb',
  },
  radii: {
    sm: '4px',
    md: '6px',
    lg: '10px',
    xl: '14px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 12px -2px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.04)',
    lg: '0 16px 32px -8px rgba(0, 0, 0, 0.14), 0 4px 8px -4px rgba(0, 0, 0, 0.06)',
  },
  fonts: {
    sans: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  },
  space: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px',
  },
};

export const darkTheme: NobsTheme = {
  ...lightTheme,
  colors: {
    background: '#09090b',
    foreground: '#fafafa',
    surface: '#111113',
    surfaceMuted: '#1c1c1f',
    surfaceHover: '#27272a',
    border: '#27272a',
    borderStrong: '#3f3f46',
    primary: '#fafafa',
    primaryForeground: '#18181b',
    primaryHover: '#e4e4e7',
    accent: '#3b82f6',
    accentForeground: '#ffffff',
    secondary: '#1c1c1f',
    secondaryForeground: '#fafafa',
    muted: '#1c1c1f',
    mutedForeground: '#a1a1aa',
    destructive: '#ef4444',
    destructiveForeground: '#ffffff',
    success: '#22c55e',
    successForeground: '#052e16',
    successBg: '#052e16',
    successBorder: '#22c55e',
    successText: '#86efac',
    warning: '#f59e0b',
    warningForeground: '#451a03',
    warningBg: '#451a03',
    warningBorder: '#f59e0b',
    warningText: '#fcd34d',
    dangerBg: '#450a0a',
    dangerBorder: '#f87171',
    dangerText: '#fca5a5',
    infoBg: '#172554',
    infoBorder: '#60a5fa',
    infoText: '#93c5fd',
    ring: '#3b82f6',
  },
};
