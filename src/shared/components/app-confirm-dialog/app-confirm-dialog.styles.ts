import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appConfirmDialogStyles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: colors.overlay,
  },
  card: {
    backgroundColor: colors.shape,
    borderRadius: 12,
    padding: 20,
    gap: 16,
  },
  title: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  message: {
    color: colors.text.secondary,
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    gap: 10,
  },
})
