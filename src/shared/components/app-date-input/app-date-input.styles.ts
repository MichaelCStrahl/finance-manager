import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appDateInputStyles = StyleSheet.create({
  calendarButton: {
    padding: 2,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: colors.shape,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 12,
    paddingBottom: 24,
    paddingHorizontal: 16,
    gap: 12,
  },
  modalTitle: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  picker: {
    alignSelf: 'center',
  },
})
