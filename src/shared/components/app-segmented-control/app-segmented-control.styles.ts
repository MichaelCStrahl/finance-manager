import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appSegmentedControlStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'stretch',
    alignSelf: 'stretch',
    width: '100%',
    height: 48,
    backgroundColor: colors.shapeSecondary,
    borderRadius: 8,
    padding: 4,
    gap: 4,
  },
  option: {
    flex: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  optionSelected: {
    backgroundColor: colors.income,
  },
  optionSelectedExpense: {
    backgroundColor: colors.expense,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  labelSelected: {
    color: colors.text.inverse,
  },
})
