export const Colors = {
  light: {
    background: '#F6F8FB',
    surface: '#FFFFFF',
    surfaceAlt: '#E9EEF9',
    text: '#0D1B2A',
    muted: '#5B6B7A',
    border: '#D8E1EB',
    primary: '#006CFF',
    onPrimary: '#FFFFFF',
    danger: '#D9342B',
    shadow: '#0D1B2A',
  },
  dark: {
    background: '#0B1220',
    surface: '#111C2F',
    surfaceAlt: '#1A2A44',
    text: '#F4F7FA',
    muted: '#A8B5C4',
    border: '#243753',
    primary: '#5AA2FF',
    onPrimary: '#0B1220',
    danger: '#FF7C75',
    shadow: '#000000',
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FontSizes = {
  h1: 32,
  h2: 24,
  body: 16,
  caption: 13,
} as const;

export const FontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 20,
} as const;
