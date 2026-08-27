import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'
import type { TransactionFormFieldsViewModel } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'

export type NewExpenseViewModelParams = {
  isActive: boolean
  onCreated: () => void
}

export type NewExpenseViewModel = TransactionFormFieldsViewModel & {
  categoryId: string
  categoryError?: string
  categoryOptions: AppSelectOption[]
  paymentMethodId: string
  paymentMethodError?: string
  paymentMethodOptions: AppSelectOption[]
  tagIds: string[]
  tagOptions: AppSelectOption[]
  isSubmitting: boolean
  submitError?: string
  onChangeCategoryId: (value: string) => void
  onChangePaymentMethodId: (value: string) => void
  onChangeTagIds: (value: string[]) => void
  onSubmit: () => void
}
