import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const rootLayoutStyles = StyleSheet.create({
  errorScreen: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.bg,
  },
  errorTitle: {
    color: colors.text.primary,
  },
  errorMessage: {
    color: colors.text.secondary,
  },
  loadingScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.header,
  },
  root: {
    flex: 1,
    backgroundColor: colors.header,
  },
  stackContent: {
    backgroundColor: colors.bg,
  },
})
