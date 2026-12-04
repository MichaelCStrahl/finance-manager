import type { TransactionFormFieldsViewModel } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'
import type { FixedInstallmentFieldsViewModel } from '@/src/shared/hooks/use-fixed-installment-fields/use-fixed-installment-fields.types'

import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

export type ExpenseFormEntry = {
  id: string
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  occurrenceAmountOverrides: OccurrenceAmountOverrides | null
  comment: string | null
  categoryId: string
  paymentMethodId: string
  tagIds: string[]
}

export type ExpenseViewModelParams = {
  isActive: boolean
  yearMonth: string
  entry: ExpenseFormEntry | null
  onSaved: () => void
  onDeleted: () => void
}

export type ExpenseLookupsViewModel = {
  categoryOptions: AppSelectOption[]
  paymentMethodOptions: AppSelectOption[]
  tagOptions: AppSelectOption[]
  lookupError?: string
  onChangeCategoryId: (value: string) => void
  onChangePaymentMethodId: (value: string) => void
  onChangeTagIds: (value: string[]) => void
  onCreateCategory: (name: string) => Promise<string>
  onCreateTag: (name: string) => Promise<string>
  onDeleteCategory: (id: string) => Promise<void>
  onDeleteTag: (id: string) => Promise<void>
}

export type ExpenseViewModel = TransactionFormFieldsViewModel & {
  categoryId: string | null
  categoryError?: string
  categoryOptions: AppSelectOption[]
  paymentMethodId: string | null
  paymentMethodError?: string
  paymentMethodOptions: AppSelectOption[]
  tagIds: string[]
  tagOptions: AppSelectOption[]
  fixedInstallment: FixedInstallmentFieldsViewModel
  isSubmitting: boolean
  isDeleting: boolean
  submitTitle: string
  submitError?: string
  onChangeCategoryId: (value: string) => void
  onChangePaymentMethodId: (value: string) => void
  onChangeTagIds: (value: string[]) => void
  onCreateCategory: (name: string) => Promise<string>
  onCreateTag: (name: string) => Promise<string>
  onDeleteCategory: (id: string) => Promise<void>
  onDeleteTag: (id: string) => Promise<void>
  onSubmit: () => void
  onDelete?: () => void
}
