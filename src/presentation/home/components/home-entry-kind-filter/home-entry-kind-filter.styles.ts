import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeEntryKindFilterStyles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.shapeSecondary,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    color: colors.text.primary,
    fontSize: 13,
    fontWeight: '600',
  },
})
