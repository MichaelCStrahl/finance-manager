type Expense = {
  id: string
  name: string
  /** Once/indefinite: value per month. Fixed: default parcel amount. */
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  categoryId: string
  paymentMethodId: string
  comment: string | null
  /** Fixed only: months that differ from the default parcel (YYYY-MM → cents). */
  occurrenceAmountOverrides: Record<string, number> | null
  tagIds: string[]
  createdAt: string
  updatedAt: string
}

type CreateExpenseData = {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  categoryId: string
  paymentMethodId: string
  comment?: string | null
  occurrenceAmountOverrides?: Record<string, number> | null
  tagIds?: string[]
}

type UpdateExpenseData = {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  categoryId: string
  paymentMethodId: string
  comment?: string | null
  occurrenceAmountOverrides?: Record<string, number> | null
  tagIds?: string[]
}
