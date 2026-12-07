import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeEntryItemStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.shape,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  pressed: {
    opacity: 0.85,
  },
  leading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    gap: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapIncome: {
    backgroundColor: colors.incomeSoft,
  },
  iconWrapExpense: {
    backgroundColor: colors.expenseSoft,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '500',
  },
  meta: {
    color: colors.text.secondary,
    fontSize: 13,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  tagChip: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagChipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  tagChipOverflow: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: colors.shapeSecondary,
  },
  tagChipOverflowText: {
    color: colors.text.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  comment: {
    color: colors.text.muted,
    fontSize: 13,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
  },
  amountIncome: {
    color: colors.income,
  },
  amountExpense: {
    color: colors.expense,
  },
})
