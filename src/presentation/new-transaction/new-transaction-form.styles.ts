import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const newTransactionFormStyles = StyleSheet.create({
  root: {
    width: '100%',
    gap: 16,
  },
  hint: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.muted,
  },
})
