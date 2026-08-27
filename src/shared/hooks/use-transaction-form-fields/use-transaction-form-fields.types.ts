import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

export type TransactionFormFieldsValues = {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  comment: string
}

export type TransactionFormFieldsViewModel = {
  name: string
  nameError?: string
  amountCents: number
  amountError?: string
  occurredOnDraft: string
  occurredOnError?: string
  recurrenceType: RecurrenceType
  recurrenceTypeError?: string
  recurrenceMonths: number | null
  recurrenceMonthsError?: string
  recurrenceOptions: AppSelectOption<RecurrenceType>[]
  comment: string
  commentError?: string
  onChangeName: (name: string) => void
  onBlurName: () => void
  onChangeAmountCents: (cents: number) => void
  onBlurAmount: () => void
  onChangeOccurredOnDraft: (value: string) => void
  onBlurOccurredOn: () => void
  onChangeRecurrenceType: (value: RecurrenceType) => void
  onChangeRecurrenceMonths: (value: string) => void
  onBlurRecurrenceMonths: () => void
  onChangeComment: (value: string) => void
  onBlurComment: () => void
}
