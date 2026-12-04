import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

export type TransactionFormFieldsValues = {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  occurrenceAmountOverrides: Record<string, number> | null
  comment: string
}

export type TransactionFormFieldsViewModel = {
  name: string
  nameError?: string
  amountCents: number
  amountError?: string
  occurredOn: string
  occurredOnDraft: string
  occurredOnError?: string
  recurrenceType: RecurrenceType
  recurrenceTypeError?: string
  recurrenceMonths: number | null
  recurrenceMonthsError?: string
  occurrenceAmountOverrides: Record<string, number> | null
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
  onChangeOccurrenceAmountOverrides: (
    overrides: Record<string, number> | null,
  ) => void
  onChangeComment: (value: string) => void
  onBlurComment: () => void
}
