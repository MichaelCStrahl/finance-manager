import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appBootErrorStyles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.bg,
  },
  title: {
    color: colors.text.primary,
  },
  message: {
    color: colors.text.secondary,
  },
})
