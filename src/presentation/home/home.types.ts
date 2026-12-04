import type { PanGesture } from 'react-native-gesture-handler'

import type { GetMonthSummaryUseCaseResponse } from '@/src/application/use-cases/get-month-summary'
import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import type { TransactionViewModelParams } from '@/src/presentation/transaction/transaction.types'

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

export type HomeViewModel = {
  yearMonth: string
  monthLabel: string
  isCurrentMonth: boolean
  kindFilter: HomeEntryKindFilter
  summary: HomeSummary | null
  entries: HomeEntry[]
  isLoading: boolean
  error: Error | null
  isTransactionSheetOpen: boolean
  sheetTitle: string
  transactionSheet: TransactionViewModelParams
  emptyListMessage: string
  onPressNewTransaction: () => void
  onPressEntry: (entry: HomeEntry) => void
  onCloseTransactionSheet: () => void
  onPreviousMonth: () => void
  onNextMonth: () => void
  onGoToCurrentMonth: () => void
  onFilterIncome: () => void
  onFilterExpense: () => void
  onClearKindFilter: () => void
  monthSwipeGesture: PanGesture
}
