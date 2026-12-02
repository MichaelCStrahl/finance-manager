import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appSelectFieldStyles = StyleSheet.create({
  wrapper: {
    width: '100%',
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text.secondary,
  },
  field: {
    width: '100%',
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: colors.shape,
    borderColor: colors.border,
  },
  selectedChips: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagChip: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  optionTagChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  createPreview: {
    gap: 8,
  },
  createPreviewLabel: {
    fontSize: 12,
    color: colors.text.muted,
  },
  fieldError: {
    borderColor: colors.danger,
  },
  fieldDisabled: {
    opacity: 0.6,
  },
  value: {
    flex: 1,
    fontSize: 16,
    color: colors.text.primary,
  },
  placeholder: {
    color: colors.text.muted,
  },
  error: {
    fontSize: 12,
    color: colors.danger,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  modalOverlay: {
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: colors.shape,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 12,
    maxHeight: '70%',
  },
  modalTitle: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  optionRow: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  optionMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  optionLabel: {
    flex: 1,
    color: colors.text.primary,
    fontSize: 16,
  },
  optionSelected: {
    color: colors.income,
    fontWeight: '600',
  },
  deleteButton: {
    padding: 4,
  },
  modalFooter: {
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 8,
  },
  createForm: {
    paddingHorizontal: 20,
    paddingBottom: 8,
    gap: 16,
  },
  createActions: {
    flexDirection: 'row',
    gap: 8,
  },
  createActionButton: {
    flex: 1,
  },
})
