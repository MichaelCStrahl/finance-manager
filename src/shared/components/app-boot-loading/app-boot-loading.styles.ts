import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appBootLoadingStyles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.header,
  },
})
