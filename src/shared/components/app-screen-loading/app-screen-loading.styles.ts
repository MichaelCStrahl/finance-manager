import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appScreenLoadingStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
})
