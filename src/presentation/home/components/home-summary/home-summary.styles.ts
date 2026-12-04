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
  containerCompact: {
    paddingBottom: 16,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  monthLabel: {
    flex: 1,
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  totalBlock: {
    gap: 6,
  },
  totalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    minHeight: 28,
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
  totalValueCompact: {
    fontSize: 28,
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
