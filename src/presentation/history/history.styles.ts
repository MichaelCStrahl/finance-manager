import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const historyStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.header,
  },
  content: {
    flex: 1,
  },
  body: {
    flex: 1,
    backgroundColor: colors.bg,
    overflow: 'hidden',
  },
  filtersBlock: {
    zIndex: 2,
    elevation: 2,
    backgroundColor: colors.bg,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  list: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 12,
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 32,
  },
})
