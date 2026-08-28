import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appInputStyles = StyleSheet.create({
  wrapper: {
    width: '100%',
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text.secondary,
  },
  fieldShell: {
    width: '100%',
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.shape,
    borderColor: colors.border,
  },
  field: {
    width: '100%',
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 14,
    fontSize: 16,
    color: colors.text.primary,
    backgroundColor: colors.shape,
    borderColor: colors.border,
  },
  fieldWithAccessory: {
    flex: 1,
    width: undefined,
    minHeight: 46,
    borderWidth: 0,
    paddingHorizontal: 0,
    backgroundColor: colors.transparent,
  },
  fieldMultiline: {
    minHeight: 96,
    paddingVertical: 12,
  },
  fieldFocused: {
    borderColor: colors.focus,
  },
  fieldError: {
    borderColor: colors.danger,
  },
  fieldDisabled: {
    opacity: 0.6,
  },
  rightAccessory: {
    flexShrink: 0,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  error: {
    flex: 1,
    fontSize: 12,
    color: colors.danger,
  },
  counter: {
    marginLeft: 'auto',
    fontSize: 12,
    color: colors.text.muted,
  },
  counterLimit: {
    color: colors.danger,
  },
})
