import { useEffect, useState } from 'react'

import { currentYearMonth } from '@/src/shared/utils/current-year-month'
import { formatYearMonthLabel } from '@/src/shared/utils/format-year-month-label'
import type { AppSegmentedOption } from '@/src/shared/components/app-segmented-control/app-segmented-control'

import { useDependencies } from '@/src/infra/dependencies'

import { toHomeEntries } from '@/src/presentation/home/home.mapper'
import type {
  HomeEntry,
  HomeSummary,
  HomeViewMode,
  HomeViewModel,
} from '@/src/presentation/home/home.types'
import { getTransactionSheetTitle } from '@/src/presentation/home/helpers/get-transaction-sheet-title'
import { toTransactionSheetEntries } from '@/src/presentation/home/helpers/to-transaction-sheet-entries'
import {
  filterHomeEntriesByKind,
  type HomeEntryKindFilter,
} from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import { getHomeEmptyListMessage } from '@/src/presentation/home/helpers/get-home-empty-list-message'
import {
  toHomeCategoryBreakdown,
  type HomeCategoryBreakdownItem,
} from '@/src/presentation/home/helpers/to-home-category-breakdown'
import { resolveSelectedHomeCategory } from '@/src/presentation/home/helpers/resolve-selected-home-category'
import type { TransactionViewModelParams } from '@/src/presentation/transaction/transaction.types'

export type { HomeViewModel } from '@/src/presentation/home/home.types'

const HOME_VIEW_MODE_OPTIONS: AppSegmentedOption<HomeViewMode>[] = [
  { value: 'list', label: 'Lista' },
  { value: 'category', label: 'Por categoria' },
]

/**
 * Home ViewModel: current-month summary + list/category modes.
 */
export const useHomeViewModel = (): HomeViewModel => {
  const { useCases } = useDependencies()

  const yearMonth = currentYearMonth()
  const [summary, setSummary] = useState<HomeSummary | null>(null)
  const [entries, setEntries] = useState<HomeEntry[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [viewMode, setViewMode] = useState<HomeViewMode>('list')
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null,
  )
  const [kindFilter, setKindFilter] = useState<HomeEntryKindFilter>('all')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [reloadToken, setReloadToken] = useState(0)
  const [isTransactionSheetOpen, setIsTransactionSheetOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<HomeEntry | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setIsLoading(true)
      setError(null)

      try {
        const [
          summaryResult,
          incomesResult,
          expensesResult,
          tagsResult,
          categoriesResult,
        ] = await Promise.all([
          useCases.getMonthSummary.execute({ yearMonth }),
          useCases.listIncomesByMonth.execute({ yearMonth }),
          useCases.listExpensesByMonth.execute({ yearMonth }),
          useCases.listTags.execute(),
          useCases.listCategories.execute(),
        ])

        if (cancelled) {
          return
        }

        setSummary(summaryResult)
        setCategories(categoriesResult.categories)
        setEntries(
          toHomeEntries(
            incomesResult.incomes,
            expensesResult.expenses,
            tagsResult.tags,
          ),
        )
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError
              : new Error(String(loadError)),
          )
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [useCases, yearMonth, reloadToken])

  const reload = () => {
    setReloadToken((token) => token + 1)
  }

  const onCloseTransactionSheet = () => {
    setIsTransactionSheetOpen(false)
    setEditingEntry(null)
  }

  const onTransactionPersisted = () => {
    onCloseTransactionSheet()
    reload()
  }

  const onPressNewTransaction = () => {
    setEditingEntry(null)
    setIsTransactionSheetOpen(true)
  }

  const onPressEntry = (entry: HomeEntry) => {
    setEditingEntry(entry)
    setIsTransactionSheetOpen(true)
  }

  const onChangeViewMode = (nextViewMode: HomeViewMode) => {
    setViewMode(nextViewMode)
    setSelectedCategoryId(null)
  }

  const onPressCategory = (item: HomeCategoryBreakdownItem) => {
    setSelectedCategoryId(item.categoryId)
  }

  const onClearSelectedCategory = () => {
    setSelectedCategoryId(null)
  }

  const onFilterIncome = () => {
    setSelectedCategoryId(null)
    setKindFilter('income')
    setViewMode('list')
  }

  const onFilterExpense = () => {
    setSelectedCategoryId(null)
    setKindFilter('expense')
  }

  const onClearKindFilter = () => {
    setKindFilter('all')
    setSelectedCategoryId(null)
    setViewMode('list')
  }

  const { incomeEntry, expenseEntry } = toTransactionSheetEntries(editingEntry)

  const transactionSheet: TransactionViewModelParams = {
    yearMonth,
    incomeEntry,
    expenseEntry,
    onSaved: onTransactionPersisted,
    onDeleted: onTransactionPersisted,
  }

  const visibleEntries = filterHomeEntriesByKind(entries, kindFilter)
  const categoryBreakdown = toHomeCategoryBreakdown(
    entries,
    categories,
    yearMonth,
  )
  const selectedCategory = resolveSelectedHomeCategory(
    categoryBreakdown,
    selectedCategoryId,
  )

  const listEntries =
    viewMode === 'category' && selectedCategory != null
      ? selectedCategory.entries
      : visibleEntries

  return {
    yearMonth,
    monthLabel: formatYearMonthLabel(yearMonth),
    viewMode,
    viewModeOptions: HOME_VIEW_MODE_OPTIONS,
    showExpenseViewModeToggle: kindFilter === 'expense',
    kindFilter,
    summary,
    entries: listEntries,
    categoryBreakdown,
    selectedCategory,
    isLoading,
    error,
    isTransactionSheetOpen,
    sheetTitle: getTransactionSheetTitle(editingEntry),
    transactionSheet,
    emptyListCopy: getHomeEmptyListMessage({
      viewMode,
      kindFilter,
      isCategoryDrillDown: selectedCategory != null,
    }),
    onChangeViewMode,
    onPressNewTransaction,
    onPressEntry,
    onPressCategory,
    onClearSelectedCategory,
    onCloseTransactionSheet,
    onFilterIncome,
    onFilterExpense,
    onClearKindFilter,
  }
}
