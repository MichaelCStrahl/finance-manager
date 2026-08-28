import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeSummaryStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.header,
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 20,
  },
  monthLabel: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: '700',
  },
  totalBlock: {
    gap: 6,
  },
  totalLabel: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  totalValue: {
    color: colors.text.primary,
    fontSize: 32,
    fontWeight: '700',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 24,
  },
})
