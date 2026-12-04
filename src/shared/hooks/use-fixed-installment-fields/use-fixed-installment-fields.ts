import { useEffect, useState } from 'react'

import { amountForMonth } from '@/src/domain/amount-for-month'
import { buildInstallmentSchedule } from '@/src/domain/build-installment-schedule'
import { toOccurrenceAmountOverrides } from '@/src/domain/to-occurrence-amount-overrides'
import { upsertOccurrenceAmountOverride } from '@/src/domain/upsert-occurrence-amount-override'
import { formatInstallmentPreview } from '@/src/shared/utils/format-installment-preview'
import { resolveFixedInstallmentUiState } from '@/src/shared/hooks/use-fixed-installment-fields/helpers/resolve-fixed-installment-ui-state'

import type { FixedInstallmentFieldsViewModel } from '@/src/shared/hooks/use-fixed-installment-fields/use-fixed-installment-fields.types'

type UseFixedInstallmentFieldsParams = {
  isActive: boolean
  isEditing: boolean
  entryKey: string
  yearMonth: string
  amountCents: number
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  occurredOn: string
  occurrenceAmountOverrides: OccurrenceAmountOverrides | null
  onChangeAmountCents: (cents: number) => void
  onChangeOccurrenceAmountOverrides: (
    overrides: OccurrenceAmountOverrides | null,
  ) => void
}

export type { FixedInstallmentFieldsViewModel }

export const useFixedInstallmentFields = ({
  isActive,
  isEditing,
  entryKey,
  yearMonth,
  amountCents,
  recurrenceType,
  recurrenceMonths,
  occurredOn,
  occurrenceAmountOverrides,
  onChangeAmountCents,
  onChangeOccurrenceAmountOverrides,
}: UseFixedInstallmentFieldsParams): FixedInstallmentFieldsViewModel => {
  const [isCustomizingInstallments, setIsCustomizingInstallments] =
    useState(false)

  const ui = resolveFixedInstallmentUiState({
    recurrenceType,
    recurrenceMonths,
    occurredOn,
    isEditing,
    yearMonth,
    isCustomizingInstallments,
  })

  useEffect(() => {
    if (!isActive) {
      return
    }

    setIsCustomizingInstallments(false)
  }, [isActive, entryKey, yearMonth])

  useEffect(() => {
    if (!ui.isFixed) {
      setIsCustomizingInstallments(false)
    }
  }, [ui.isFixed])

  const installmentSchedule = ui.canBuildSchedule
    ? buildInstallmentSchedule({
        amountCents,
        months: ui.months,
        occurredOn,
        overrides: occurrenceAmountOverrides,
      })
    : []

  const monthAmountCents = ui.showMonthAmount
    ? amountForMonth(
        {
          amountCents,
          occurredOn,
          recurrenceType: 'fixed',
          recurrenceMonths: ui.months,
          occurrenceAmountOverrides,
        },
        yearMonth,
      )
    : null

  const onChangeParcelAmountCents = (cents: number) => {
    onChangeAmountCents(cents)
    onChangeOccurrenceAmountOverrides(null)
    setIsCustomizingInstallments(false)
  }

  const onChangeMonthAmountCents = (cents: number) => {
    if (!ui.showMonthAmount || ui.months < 2) {
      return
    }

    const nextOverrides = upsertOccurrenceAmountOverride({
      overrides: occurrenceAmountOverrides,
      yearMonth,
      amountCents: cents,
      baseAmountCents: amountCents,
      occurredOn,
      recurrenceMonths: ui.months,
    })

    onChangeOccurrenceAmountOverrides(nextOverrides)
  }

  const onToggleCustomizeInstallments = () => {
    if (ui.isCustomizingInstallments) {
      onChangeOccurrenceAmountOverrides(null)
      setIsCustomizingInstallments(false)
      return
    }

    setIsCustomizingInstallments(true)
  }

  const onChangeInstallmentAmount = (index: number, cents: number) => {
    if (!ui.canBuildSchedule) {
      return
    }

    const nextAmounts = installmentSchedule.map((item) => item.amountCents)
    nextAmounts[index] = cents

    const nextOverrides = toOccurrenceAmountOverrides({
      amountCents,
      months: ui.months,
      occurredOn,
      amounts: nextAmounts,
    })

    onChangeOccurrenceAmountOverrides(nextOverrides)
  }

  return {
    showMainAmountField: ui.showMainAmountField,
    parcelAmountLabel: ui.parcelAmountLabel,
    parcelAmountCents: ui.showBaseParcelAmount ? amountCents : null,
    monthAmountLabel: ui.monthAmountLabel,
    monthAmountCents,
    installmentPreview:
      ui.isFixed && ui.months >= 2
        ? formatInstallmentPreview(installmentSchedule)
        : null,
    isCustomizingInstallments: ui.isCustomizingInstallments,
    showCustomizeInstallments: ui.showCustomizeInstallments,
    customizeToggleLabel: ui.customizeToggleLabel,
    installmentSchedule,
    onChangeParcelAmountCents,
    onChangeMonthAmountCents,
    onToggleCustomizeInstallments,
    onChangeInstallmentAmount,
  }
}
