import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const transactionFormFooterStyles = StyleSheet.create({
  footer: {
    paddingTop: 16,
    paddingBottom: 8,
    gap: 8,
  },
  submitError: {
    fontSize: 12,
    color: colors.danger,
  },
})
