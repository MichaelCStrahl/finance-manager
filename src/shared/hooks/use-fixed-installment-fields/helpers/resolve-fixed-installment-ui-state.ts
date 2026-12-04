import {
  getFixedInstallment,
  type FixedInstallment,
} from '@/src/domain/get-fixed-installment'

export type FixedInstallmentUiState = {
  isFixed: boolean
  months: number
  canBuildSchedule: boolean
  showMainAmountField: boolean
  showBaseParcelAmount: boolean
  showMonthAmount: boolean
  showCustomizeInstallments: boolean
  isCustomizingInstallments: boolean
  monthAmountLabel: string | null
  parcelAmountLabel: string | null
  customizeToggleLabel: string
  activeInstallment: FixedInstallment | null
}

export function resolveFixedInstallmentUiState(params: {
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  occurredOn: string
  isEditing: boolean
  yearMonth: string
  isCustomizingInstallments: boolean
}): FixedInstallmentUiState {
  const isFixed = params.recurrenceType === 'fixed'
  const months = params.recurrenceMonths ?? 0
  const canBuildSchedule =
    isFixed && months >= 2 && params.occurredOn.length >= 10

  const activeInstallment = canBuildSchedule
    ? getFixedInstallment(
        {
          occurredOn: params.occurredOn,
          recurrenceType: 'fixed',
          recurrenceMonths: months,
        },
        params.yearMonth,
      )
    : null

  const showMonthAmount = params.isEditing && activeInstallment != null
  const showCustomizeInstallments = isFixed && months >= 2
  const showBaseParcelAmount = isFixed && !showMonthAmount
  const isCustomizingInstallments =
    params.isCustomizingInstallments && showCustomizeInstallments

  let monthAmountLabel: string | null = null

  if (showMonthAmount && activeInstallment != null) {
    monthAmountLabel = `Parcela deste mês (${activeInstallment.current}/${activeInstallment.total})`
  }

  return {
    isFixed,
    months,
    canBuildSchedule,
    showMainAmountField: !isFixed,
    showBaseParcelAmount,
    showMonthAmount,
    showCustomizeInstallments,
    isCustomizingInstallments,
    monthAmountLabel,
    parcelAmountLabel: showBaseParcelAmount ? 'Valor da parcela' : null,
    customizeToggleLabel: isCustomizingInstallments
      ? 'Usar parcelas iguais'
      : 'Personalizar parcelas',
    activeInstallment,
  }
}
