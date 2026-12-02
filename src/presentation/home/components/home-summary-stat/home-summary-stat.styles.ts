import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeSummaryStatStyles = StyleSheet.create({
  stat: {
    flex: 1,
    gap: 6,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  statSelectedIncome: {
    backgroundColor: colors.incomeSoft,
  },
  statSelectedExpense: {
    backgroundColor: colors.expenseSoft,
  },
  pressed: {
    opacity: 0.75,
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
    fontWeight: '600',
    color: colors.text.primary,
  },
  statValueIncome: {
    color: colors.income,
  },
  statValueExpense: {
    color: colors.expense,
  },
})
