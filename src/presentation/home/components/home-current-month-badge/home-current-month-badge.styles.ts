import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeCurrentMonthBadgeStyles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.shapeSecondary,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  label: {
    color: colors.text.primary,
    fontSize: 13,
    fontWeight: '600',
  },
})
