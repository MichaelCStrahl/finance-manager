import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeSummaryStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.header,
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 16,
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
  totalCard: {
    backgroundColor: colors.total,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 8,
  },
  totalCardCompact: {
    paddingHorizontal: 16,
    paddingVertical: 14,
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
    color: colors.text.inverse,
    fontSize: 14,
    opacity: 0.9,
  },
  totalValue: {
    color: colors.text.inverse,
    fontSize: 32,
    fontWeight: '700',
  },
  totalValueCompact: {
    fontSize: 28,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
})
