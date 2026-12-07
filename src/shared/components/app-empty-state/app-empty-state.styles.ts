import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appEmptyStateStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 24,
    gap: 12,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.shape,
    marginBottom: 4,
  },
  title: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  description: {
    color: colors.text.muted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  actionWrap: {
    marginTop: 8,
    alignSelf: 'stretch',
  },
})
