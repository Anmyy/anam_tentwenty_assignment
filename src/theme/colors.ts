export const COLORS = {
  // Primary
  primary: '#2E2739',
  background: '#F6F6FA',
  white: '#FFFFFF',
  black: '#202C43',

  // Secondary
  secondary: '#61C3F2',

  text: {
    primary: '#202C43',
    secondary: '#DBDBDF',
    light: '#FFFFFF',
    blue:'#61C3F2',
  },

  tab: {
    background: '#2E2739',
    active: '#FFFFFF',
    inactive: '#827D88',
  },

  button: {
    primary: '#61C3F2',
    secondary: '#202C43',
  },


  // Accent Colors
  turquoise: '#15D2BC',
  pink: '#E26CA5',
  purple: '#564CA3',
  yellow: '#CD9D0F',
  lightGray: '#DBDBDF',
  gray: '#827D88',

} as const;

export type ColorKeys = keyof typeof COLORS;

