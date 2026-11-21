/**
 * Color tokens inspired by DT Money (Ignite / Figma Community).
 * Mapped to the tokens of the MVP §9.
 */
export const colors = {
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',

  /** List background / content area (`--bg`) */
  bg: '#202024',
  /** Dark header (`--header`) */
  header: '#121214',
  /** Green income / CTA (`--income`) */
  income: '#00875F',
  incomeDark: '#015F43',
  /** Red expenses (`--expense`) */
  expense: '#F75A68',
  /** Total highlight (`--total`) */
  total: '#015F43',
  /** Surfaces / cards / sheet (`--shape`) */
  shape: '#29292E',
  shapeSecondary: '#323238',
  shapeTertiary: '#323238',

  text: {
    primary: '#E1E1E6',
    secondary: '#C4C4CC',
    muted: '#7C7C8A',
    inverse: '#FFFFFF',
  },

  border: '#323238',
  danger: '#F75A68',
  focus: '#00875F',
} as const

export type ThemeColors = typeof colors
