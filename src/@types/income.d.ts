type Income = {
  id: string
  name: string
  /** Once/indefinite: value per month. Fixed: default parcel amount. */
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  comment: string | null
  occurrenceAmountOverrides: OccurrenceAmountOverrides | null
  createdAt: string
  updatedAt: string
}

type CreateIncomeData = {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  comment?: string | null
  occurrenceAmountOverrides?: OccurrenceAmountOverrides | null
}

type UpdateIncomeData = {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  comment?: string | null
  occurrenceAmountOverrides?: OccurrenceAmountOverrides | null
}
