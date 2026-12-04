import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const historyFiltersStyles = StyleSheet.create({
  root: {
    gap: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchField: {
    flex: 1,
  },
  filterButton: {
    height: 48,
    minWidth: 48,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: colors.shape,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  filterButtonActive: {
    borderColor: colors.focus,
  },
  filterButtonPressed: {
    opacity: 0.8,
  },
  filterCount: {
    color: colors.text.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  clearButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: colors.shape,
  },
  clearButtonPressed: {
    opacity: 0.85,
  },
  clearLabel: {
    color: colors.text.primary,
    fontSize: 13,
    fontWeight: '600',
  },
})
