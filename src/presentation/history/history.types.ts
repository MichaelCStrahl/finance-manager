import type { PanGesture } from 'react-native-gesture-handler'

import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'
import type {
  HomeEntry,
  HomeSummary,
} from '@/src/presentation/home/home.types'
import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import type { TransactionViewModelParams } from '@/src/presentation/transaction/transaction.types'

export type HistoryEntry = HomeEntry
export type HistorySummary = HomeSummary

export type HistoryViewModel = {
  yearMonth: string
  monthLabel: string
  isCurrentMonth: boolean
  kindFilter: HomeEntryKindFilter
  searchQuery: string
  categoryId: string | null
  tagId: string | null
  paymentMethodId: string | null
  draftCategoryId: string | null
  draftTagId: string | null
  draftPaymentMethodId: string | null
  categoryOptions: AppSelectOption[]
  tagOptions: AppSelectOption[]
  paymentMethodOptions: AppSelectOption[]
  advancedFilterCount: number
  showClearButton: boolean
  isAdvancedFiltersOpen: boolean
  summary: HistorySummary | null
  entries: HistoryEntry[]
  isLoading: boolean
  error: Error | null
  isTransactionSheetOpen: boolean
  sheetTitle: string
  transactionSheet: TransactionViewModelParams
  emptyListMessage: string
  onPressEntry: (entry: HistoryEntry) => void
  onCloseTransactionSheet: () => void
  onPreviousMonth: () => void
  onNextMonth: () => void
  onGoToCurrentMonth: () => void
  onFilterIncome: () => void
  onFilterExpense: () => void
  onClearKindFilter: () => void
  onChangeSearchQuery: (value: string) => void
  onChangeDraftCategoryId: (value: string) => void
  onChangeDraftTagId: (value: string) => void
  onChangeDraftPaymentMethodId: (value: string) => void
  onOpenAdvancedFilters: () => void
  onCloseAdvancedFilters: () => void
  onClearAdvancedFiltersDraft: () => void
  onApplyAdvancedFilters: () => void
  onClearFilters: () => void
  monthSwipeGesture: PanGesture
}
