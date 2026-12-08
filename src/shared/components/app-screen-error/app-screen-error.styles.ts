import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appScreenErrorStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.header,
    padding: 24,
  },
  message: {
    color: colors.text.primary,
    fontSize: 16,
    textAlign: 'center',
  },
  detail: {
    marginTop: 8,
    color: colors.text.muted,
    fontSize: 14,
    textAlign: 'center',
  },
})
