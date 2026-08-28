import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeLoadingStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.header,
    padding: 24,
  },
})
