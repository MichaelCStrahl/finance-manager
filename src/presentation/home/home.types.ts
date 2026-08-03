import type { GetMonthSummaryUseCaseResponse } from '@/src/application/use-cases/get-month-summary'

export type HomeEntryKind = 'income' | 'expense'

export type HomeEntry = {
  id: string
  kind: HomeEntryKind
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
}

export type HomeSummary = GetMonthSummaryUseCaseResponse
