export const COLORS = {
  // Primary
  primary: '#2E2739',

  // Secondary
  secondary: '#61C3F2',

  // Accent Colors
  turquoise: '#15D2BC',
  pink: '#E26CA5',
  purple: '#564CA3',
  yellow: '#CD9D0F',

  // Neutral
  white: '#FFFFFF',
  background: '#F6F6FA',
  lightGray: '#DBDBDF',
  gray: '#827D88',

} as const;

export type ColorKeys = keyof typeof COLORS;

