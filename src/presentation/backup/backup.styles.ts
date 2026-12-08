import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const backupStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.header,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  title: {
    flex: 1,
    color: colors.text.primary,
    fontSize: 22,
    fontWeight: '700',
  },
  body: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  description: {
    color: colors.text.secondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  actions: {
    gap: 10,
    marginBottom: 20,
  },
  errorBanner: {
    backgroundColor: colors.expenseSoft,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: colors.expense,
    fontSize: 13,
    lineHeight: 18,
  },
  listContent: {
    paddingBottom: 32,
    flexGrow: 1,
  },
  busyOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    zIndex: 10,
  },
  busyText: {
    color: colors.text.inverse,
    fontSize: 15,
    fontWeight: '600',
  },
})
