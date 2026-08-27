import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const newTransactionFormStyles = StyleSheet.create({
  scroll: {
    width: '100%',
    maxHeight: 480,
  },
  root: {
    width: '100%',
    gap: 16,
    paddingBottom: 8,
  },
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
