import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeMonthNavigatorStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  button: {
    padding: 4,
  },
  pressed: {
    opacity: 0.7,
  },
  monthLabel: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: '700',
  },
})
