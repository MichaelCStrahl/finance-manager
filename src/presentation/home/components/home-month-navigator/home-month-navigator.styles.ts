import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeMonthNavigatorStyles = StyleSheet.create({
  container: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sideSlot: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navCluster: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  edgeHint: {
    paddingVertical: 8,
    paddingHorizontal: 6,
    opacity: 0.45,
  },
  edgeHintPressed: {
    opacity: 0.85,
  },
  monthCenter: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 4,
  },
  monthLabel: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
    textTransform: 'capitalize',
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
})
