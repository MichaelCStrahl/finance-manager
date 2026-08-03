import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appButtonStyles = StyleSheet.create({
  base: {
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    minHeight: 48,
  },
  fullWidth: {
    width: '100%',
  },
  primary: {
    backgroundColor: colors.income,
  },
  secondary: {
    backgroundColor: colors.shapeSecondary,
  },
  danger: {
    backgroundColor: colors.danger,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    color: colors.text.inverse,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
})
