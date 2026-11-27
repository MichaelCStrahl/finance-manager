import type { TransactionFormFieldsViewModel } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'

export type IncomeFormEntry = {
  id: string
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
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
  isSubmitting: boolean
  isDeleting: boolean
  submitTitle: string
  submitError?: string
  onSubmit: () => void
  onDelete?: () => void
}
