import type { GetMonthSummaryUseCaseResponse } from '@/src/application/use-cases/get-month-summary'
import type { AppSegmentedOption } from '@/src/shared/components/app-segmented-control/app-segmented-control'
import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import type { HomeEmptyListCopy } from '@/src/presentation/home/helpers/get-home-empty-list-message'
import type { HomeCategoryBreakdownItem } from '@/src/presentation/home/helpers/to-home-category-breakdown'
import type { TransactionViewModelParams } from '@/src/presentation/transaction/transaction.types'

export type HomeEntryKind = 'income' | 'expense'

export type HomeViewMode = 'list' | 'category'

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
  viewMode: HomeViewMode
  viewModeOptions: AppSegmentedOption<HomeViewMode>[]
  showExpenseViewModeToggle: boolean
  kindFilter: HomeEntryKindFilter
  summary: HomeSummary | null
  entries: HomeEntry[]
  categoryBreakdown: HomeCategoryBreakdownItem[]
  selectedCategory: HomeCategoryBreakdownItem | null
  isLoading: boolean
  error: Error | null
  isTransactionSheetOpen: boolean
  sheetTitle: string
  transactionSheet: TransactionViewModelParams
  emptyListCopy: HomeEmptyListCopy
  onChangeViewMode: (viewMode: HomeViewMode) => void
  onPressNewTransaction: () => void
  onPressEntry: (entry: HomeEntry) => void
  onPressCategory: (item: HomeCategoryBreakdownItem) => void
  onClearSelectedCategory: () => void
  onCloseTransactionSheet: () => void
  onFilterIncome: () => void
  onFilterExpense: () => void
  onClearKindFilter: () => void
}
