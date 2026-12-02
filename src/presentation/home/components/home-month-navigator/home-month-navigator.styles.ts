import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeMonthNavigatorStyles = StyleSheet.create({
  container: {
    gap: 10,
  },
  row: {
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
  monthCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  monthLabel: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: '700',
  },
  monthLabelCurrent: {
    fontSize: 22,
  },
  currentBadge: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: colors.incomeDark,
  },
  currentBadgeText: {
    color: colors.text.inverse,
    fontSize: 11,
    fontWeight: '700',
  },
  currentMonthButton: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.shapeSecondary,
  },
  currentMonthButtonText: {
    color: colors.text.primary,
    fontSize: 13,
    fontWeight: '600',
  },
})
