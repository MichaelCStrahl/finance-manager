import type { GetMonthSummaryUseCaseResponse } from '@/src/application/use-cases/get-month-summary'

export type HomeEntryKind = 'income' | 'expense'

type HomeEntryBase = {
  id: string
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  occurrenceAmountOverrides: OccurrenceAmountOverrides | null
  comment: string | null
}

export type HomeIncomeEntry = HomeEntryBase & {
  kind: 'income'
}

export type HomeExpenseEntry = HomeEntryBase & {
  kind: 'expense'
  categoryId: string
  paymentMethodId: string
  tagIds: string[]
  tagNames: string[]
}

export type HomeEntry = HomeIncomeEntry | HomeExpenseEntry

export type HomeSummary = GetMonthSummaryUseCaseResponse
