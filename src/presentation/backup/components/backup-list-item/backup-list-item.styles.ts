import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const backupListItemStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.shape,
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  typeLabel: {
    color: colors.text.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  statusLabel: {
    color: colors.text.muted,
    fontSize: 12,
  },
  meta: {
    color: colors.text.secondary,
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionButton: {
    flexGrow: 1,
    minWidth: 96,
  },
})
