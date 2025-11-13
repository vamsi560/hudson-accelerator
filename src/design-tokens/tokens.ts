/**
 * Design token constants kept in sync with the SCSS variables under `src/design-tokens`.
 * These exports enable usage inside TypeScript (e.g. component styles, chart configs).
 */
export const Colors = {
  primary: {
    50: '#e0f2fe',
    100: '#bae6fd',
    200: '#7dd3fc',
    300: '#38bdf8',
    400: '#0ea5e9',
    500: '#0284c7',
    600: '#0369a1',
    700: '#075985',
    800: '#0c4a6e',
    900: '#0a3651',
  },
  secondary: {
    50: '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',
    500: '#ec4899',
    600: '#db2777',
    700: '#be185d',
    800: '#9d174d',
    900: '#831843',
  },
  surface: '#ffffff',
  surfaceMuted: '#f8fafc',
  surfaceElevated: '#0f172a',
  border: '#cbd5f5',
  text: '#0f172a',
  textMuted: '#475569',
  success: '#16a34a',
  warning: '#f59e0b',
  error: '#ef4444',
} as const;

export const Typography = {
  fontFamilySans: "'Inter', 'Segoe UI', sans-serif",
  fontFamilyMono: "'Fira Code', 'Menlo', monospace",
  size: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '2.5rem',
  },
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const Spacing = {
  0: 0,
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.5rem',
  6: '2rem',
  7: '3rem',
  8: '4rem',
} as const;

export const Radii = {
  xs: '0.125rem',
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  pill: '9999px',
} as const;

export const Elevation = {
  xs: '0 1px 2px rgba(15, 23, 42, 0.06)',
  sm: '0 4px 6px rgba(15, 23, 42, 0.08)',
  md: '0 10px 15px rgba(15, 23, 42, 0.12)',
  lg: '0 20px 25px rgba(15, 23, 42, 0.15)',
  xl: '0 25px 50px rgba(15, 23, 42, 0.2)',
} as const;

export const Animations = {
  duration: {
    fast: '120ms',
    base: '200ms',
    slow: '320ms',
  },
  timing: {
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
    accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
  },
} as const;

