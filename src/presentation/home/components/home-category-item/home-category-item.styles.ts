import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeCategoryItemStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.shape,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  pressed: {
    opacity: 0.85,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '500',
  },
  meta: {
    color: colors.text.muted,
    fontSize: 13,
  },
  amounts: {
    alignItems: 'flex-end',
    gap: 2,
  },
  amount: {
    color: colors.expense,
    fontSize: 16,
    fontWeight: '700',
  },
  percent: {
    color: colors.text.secondary,
    fontSize: 13,
    fontWeight: '600',
  },
  barTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: colors.shapeSecondary,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: colors.expense,
  },
})
