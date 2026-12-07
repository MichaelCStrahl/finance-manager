import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeSummaryStatStyles = StyleSheet.create({
  stat: {
    flex: 1,
    gap: 8,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: colors.shape,
  },
  statSelectedIncome: {
    backgroundColor: colors.incomeSoft,
  },
  statSelectedExpense: {
    backgroundColor: colors.expenseSoft,
  },
  pressed: {
    opacity: 0.85,
  },
  statAlignEnd: {
    alignItems: 'flex-end',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statLabel: {
    color: colors.text.secondary,
    fontSize: 13,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
  },
  statValueIncome: {
    color: colors.income,
  },
  statValueExpense: {
    color: colors.expense,
  },
})
