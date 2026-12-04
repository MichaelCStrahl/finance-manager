import { useEffect, useState } from 'react'

import { amountForMonth } from '@/src/domain/amount-for-month'
import { buildInstallmentSchedule } from '@/src/domain/build-installment-schedule'
import type { OccurrenceAmountOverrides } from '@/src/domain/build-installment-schedule'
import { getFixedInstallment } from '@/src/domain/get-fixed-installment'
import { toOccurrenceAmountOverrides } from '@/src/domain/to-occurrence-amount-overrides'
import { upsertOccurrenceAmountOverride } from '@/src/domain/upsert-occurrence-amount-override'
import { formatInstallmentPreview } from '@/src/shared/utils/format-installment-preview'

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

  const isFixed = recurrenceType === 'fixed'
  const months = recurrenceMonths ?? 0
  const canBuildSchedule = isFixed && months >= 2 && occurredOn.length >= 10

  const activeInstallment = canBuildSchedule
    ? getFixedInstallment(
        {
          occurredOn,
          recurrenceType: 'fixed',
          recurrenceMonths: months,
        },
        yearMonth,
      )
    : null

  const showMonthAmount = isEditing && activeInstallment != null

  useEffect(() => {
    if (!isActive) {
      return
    }

    setIsCustomizingInstallments(false)
  }, [isActive, entryKey, yearMonth])

  useEffect(() => {
    if (!isFixed) {
      setIsCustomizingInstallments(false)
    }
  }, [isFixed])

  const installmentSchedule = canBuildSchedule
    ? buildInstallmentSchedule({
        amountCents,
        months,
        occurredOn,
        overrides: occurrenceAmountOverrides,
      })
    : []

  const monthAmountCents = showMonthAmount
    ? amountForMonth(
        {
          amountCents,
          occurredOn,
          recurrenceType: 'fixed',
          recurrenceMonths: months,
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
    if (!showMonthAmount || months < 2) {
      return
    }

    const nextOverrides = upsertOccurrenceAmountOverride({
      overrides: occurrenceAmountOverrides,
      yearMonth,
      amountCents: cents,
      baseAmountCents: amountCents,
      occurredOn,
      recurrenceMonths: months,
    })

    onChangeOccurrenceAmountOverrides(nextOverrides)
  }

  const onToggleCustomizeInstallments = () => {
    if (isCustomizingInstallments) {
      onChangeOccurrenceAmountOverrides(null)
      setIsCustomizingInstallments(false)
      return
    }

    setIsCustomizingInstallments(true)
  }

  const onChangeInstallmentAmount = (index: number, cents: number) => {
    if (!canBuildSchedule) {
      return
    }

    const nextAmounts = installmentSchedule.map((item) => item.amountCents)
    nextAmounts[index] = cents

    const nextOverrides = toOccurrenceAmountOverrides({
      amountCents,
      months,
      occurredOn,
      amounts: nextAmounts,
    })

    onChangeOccurrenceAmountOverrides(nextOverrides)
  }

  const showCustomize = isFixed && months >= 2

  let monthAmountLabel: string | null = null

  if (showMonthAmount && activeInstallment != null) {
    monthAmountLabel = `Parcela deste mês (${activeInstallment.current}/${activeInstallment.total})`
  }

  const showBaseParcelAmount = isFixed && !showMonthAmount

  return {
    showMainAmountField: !isFixed,
    parcelAmountLabel: showBaseParcelAmount ? 'Valor da parcela' : null,
    parcelAmountCents: showBaseParcelAmount ? amountCents : null,
    monthAmountLabel,
    monthAmountCents,
    installmentPreview:
      isFixed && months >= 2
        ? formatInstallmentPreview(installmentSchedule)
        : null,
    isCustomizingInstallments: isCustomizingInstallments && showCustomize,
    showCustomizeInstallments: showCustomize,
    customizeToggleLabel: isCustomizingInstallments
      ? 'Usar parcelas iguais'
      : 'Personalizar parcelas',
    installmentSchedule,
    onChangeParcelAmountCents,
    onChangeMonthAmountCents,
    onToggleCustomizeInstallments,
    onChangeInstallmentAmount,
  }
}
