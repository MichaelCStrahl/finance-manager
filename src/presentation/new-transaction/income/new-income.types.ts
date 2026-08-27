import type { TransactionFormFieldsViewModel } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'

export type NewIncomeViewModelParams = {
  isActive: boolean
  onCreated: () => void
}

export type NewIncomeViewModel = TransactionFormFieldsViewModel & {
  isSubmitting: boolean
  submitError?: string
  onSubmit: () => void
}
