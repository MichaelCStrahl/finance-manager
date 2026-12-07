import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeCategoryDrillDownStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 4,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    flex: 1,
    color: colors.text.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  amount: {
    color: colors.expense,
    fontSize: 14,
    fontWeight: '700',
  },
})
