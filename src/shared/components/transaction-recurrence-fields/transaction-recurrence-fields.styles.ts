import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

/** Rough height of one AppMoneyInput (label + field) + list gap. */
const INSTALLMENT_ROW_HEIGHT = 84
const VISIBLE_INSTALLMENT_ROWS = 2.35

export const transactionRecurrenceFieldsStyles = StyleSheet.create({
  preview: {
    marginTop: -4,
    marginBottom: 4,
    fontSize: 13,
    lineHeight: 18,
    color: colors.text.muted,
  },
  customizeToggle: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  customizeToggleText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.income,
    fontWeight: '600',
  },
  installmentPanel: {
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.focus,
    backgroundColor: colors.incomeSoft,
    paddingTop: 12,
    paddingHorizontal: 12,
    paddingBottom: 10,
    gap: 8,
  },
  installmentPanelTitle: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  installmentScroll: {
    maxHeight: INSTALLMENT_ROW_HEIGHT * VISIBLE_INSTALLMENT_ROWS,
  },
  installmentList: {
    gap: 12,
    paddingBottom: 4,
  },
  installmentScrollHint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  installmentScrollHintText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.text.muted,
  },
})
