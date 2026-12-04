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
  incomeSoft: 'rgba(0, 135, 95, 0.16)',
  /** Red expenses (`--expense`) */
  expense: '#F75A68',
  expenseSoft: 'rgba(247, 90, 104, 0.14)',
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
  /** Modal / sheet dimming layer */
  overlay: 'rgba(0, 0, 0, 0.55)',

  /**
   * Soft tag chip pairs for dark UI — readable without competing with amounts.
   * Keys are English identifiers; seed label matching stays in getTagChipColors.
   */
  tag: {
    housing: { background: '#2A3142', text: '#A8B4D4' },
    food: { background: '#3A3228', text: '#D4C09A' },
    transport: { background: '#24363A', text: '#8FC4C4' },
    health: { background: '#3A2830', text: '#D4A0AE' },
    leisure: { background: '#322840', text: '#B8A0D4' },
    education: { background: '#243840', text: '#8FB8D4' },
    other: { background: '#323238', text: '#C4C4CC' },
    fallbackA: { background: '#2E3340', text: '#A8B0C4' },
    fallbackB: { background: '#2E3A34', text: '#A0C4B0' },
    fallbackC: { background: '#3A3034', text: '#C4A8B0' },
  },
} as const

export type ThemeColors = typeof colors
