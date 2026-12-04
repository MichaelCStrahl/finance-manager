import type { TransactionFormFieldsViewModel } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'
import type { FixedInstallmentFieldsViewModel } from '@/src/shared/hooks/use-fixed-installment-fields/use-fixed-installment-fields.types'

export type IncomeFormEntry = {
  id: string
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  occurrenceAmountOverrides: OccurrenceAmountOverrides | null
  comment: string | null
}

export type IncomeViewModelParams = {
  isActive: boolean
  yearMonth: string
  entry: IncomeFormEntry | null
  onSaved: () => void
  onDeleted: () => void
}

export type IncomeViewModel = TransactionFormFieldsViewModel & {
  fixedInstallment: FixedInstallmentFieldsViewModel
  isSubmitting: boolean
  isDeleting: boolean
  submitTitle: string
  submitError?: string
  onSubmit: () => void
  onDelete?: () => void
}
