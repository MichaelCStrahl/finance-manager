import { useEffect, useState } from 'react'
import { usePanGesture } from 'react-native-gesture-handler'

import { currentYearMonth } from '@/src/shared/utils/current-year-month'
import { formatYearMonthLabel } from '@/src/shared/utils/format-year-month-label'
import { isCurrentYearMonth } from '@/src/shared/utils/is-current-year-month'
import { shiftYearMonth } from '@/src/shared/utils/shift-year-month'

import { useDependencies } from '@/src/infra/dependencies'

import { toHistoryEntries } from '@/src/presentation/history/history.mapper'
import type {
  HistoryEntry,
  HistorySummary,
  HistoryViewModel,
} from '@/src/presentation/history/history.types'
import { createEmptyAdvancedHistoryFilters } from '@/src/presentation/history/helpers/create-empty-advanced-history-filters'
import { createEmptyHistoryFilters } from '@/src/presentation/history/helpers/create-empty-history-filters'
import { filterHistoryEntries } from '@/src/presentation/history/helpers/filter-history-entries'
import { getHistoryEmptyListMessage } from '@/src/presentation/history/helpers/get-history-empty-list-message'
import { parseHistoryFilterSelectValue } from '@/src/presentation/history/helpers/parse-history-filter-select-value'
import { toHistoryFilterOptions } from '@/src/presentation/history/helpers/to-history-filter-options'
import { countAdvancedHistoryFilters } from '@/src/presentation/history/helpers/count-advanced-history-filters'
import { hasClearableHistoryFilters } from '@/src/presentation/history/helpers/has-clearable-history-filters'
import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'
import { getTransactionSheetTitle } from '@/src/presentation/home/helpers/get-transaction-sheet-title'
import { toTransactionSheetEntries } from '@/src/presentation/home/helpers/to-transaction-sheet-entries'
import { getMonthSwipeDirection } from '@/src/presentation/home/helpers/get-month-swipe-direction'
import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import type { TransactionViewModelParams } from '@/src/presentation/transaction/transaction.types'

export type { HistoryViewModel } from '@/src/presentation/history/history.types'

const MONTH_SWIPE_ACTIVE_RANGE_X_PX: [number, number] = [-16, 16]
const MONTH_SWIPE_FAIL_RANGE_Y_PX: [number, number] = [-16, 16]

export const useHistoryViewModel = (): HistoryViewModel => {
  const { useCases } = useDependencies()

  const [yearMonth, setYearMonth] = useState(() => currentYearMonth())
  const [summary, setSummary] = useState<HistorySummary | null>(null)
  const [entries, setEntries] = useState<HistoryEntry[]>([])
  const [kindFilter, setKindFilter] = useState<HomeEntryKindFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [tagId, setTagId] = useState<string | null>(null)
  const [paymentMethodId, setPaymentMethodId] = useState<string | null>(null)
  const [draftCategoryId, setDraftCategoryId] = useState<string | null>(null)
  const [draftTagId, setDraftTagId] = useState<string | null>(null)
  const [draftPaymentMethodId, setDraftPaymentMethodId] = useState<
    string | null
  >(null)
  const [categoryOptions, setCategoryOptions] = useState<AppSelectOption[]>([])
  const [tagOptions, setTagOptions] = useState<AppSelectOption[]>([])
  const [paymentMethodOptions, setPaymentMethodOptions] = useState<
    AppSelectOption[]
  >([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [reloadToken, setReloadToken] = useState(0)
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false)
  const [isTransactionSheetOpen, setIsTransactionSheetOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<HistoryEntry | null>(null)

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
          paymentMethodsResult,
        ] = await Promise.all([
          useCases.getMonthSummary.execute({ yearMonth }),
          useCases.listIncomesByMonth.execute({ yearMonth }),
          useCases.listExpensesByMonth.execute({ yearMonth }),
          useCases.listTags.execute(),
          useCases.listCategories.execute(),
          useCases.listPaymentMethods.execute(),
        ])

        if (cancelled) {
          return
        }

        const filterOptions = toHistoryFilterOptions({
          categories: categoriesResult.categories,
          paymentMethods: paymentMethodsResult.paymentMethods,
          tags: tagsResult.tags,
        })

        setSummary(summaryResult)
        setEntries(
          toHistoryEntries(
            incomesResult.incomes,
            expensesResult.expenses,
            tagsResult.tags,
          ),
        )
        setCategoryOptions(filterOptions.categoryOptions)
        setTagOptions(filterOptions.tagOptions)
        setPaymentMethodOptions(filterOptions.paymentMethodOptions)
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

  useEffect(() => {
    const emptyFilters = createEmptyHistoryFilters()
    const emptyAdvancedFilters = createEmptyAdvancedHistoryFilters()

    setKindFilter(emptyFilters.kind)
    setSearchQuery(emptyFilters.searchQuery)
    setCategoryId(emptyAdvancedFilters.categoryId)
    setTagId(emptyAdvancedFilters.tagId)
    setPaymentMethodId(emptyAdvancedFilters.paymentMethodId)
    setDraftCategoryId(emptyAdvancedFilters.categoryId)
    setDraftTagId(emptyAdvancedFilters.tagId)
    setDraftPaymentMethodId(emptyAdvancedFilters.paymentMethodId)
    setIsAdvancedFiltersOpen(false)
  }, [yearMonth])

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

  const onPressEntry = (entry: HistoryEntry) => {
    setEditingEntry(entry)
    setIsTransactionSheetOpen(true)
  }

  const onPreviousMonth = () => {
    setYearMonth((current) => shiftYearMonth(current, -1))
  }

  const onNextMonth = () => {
    setYearMonth((current) => shiftYearMonth(current, 1))
  }

  const onGoToCurrentMonth = () => {
    setYearMonth(currentYearMonth())
  }

  const onFilterIncome = () => {
    setKindFilter('income')
  }

  const onFilterExpense = () => {
    setKindFilter('expense')
  }

  const onClearKindFilter = () => {
    setKindFilter('all')
  }

  const onChangeSearchQuery = (value: string) => {
    setSearchQuery(value)
  }

  const onChangeDraftCategoryId = (value: string) => {
    setDraftCategoryId(parseHistoryFilterSelectValue(value))
  }

  const onChangeDraftTagId = (value: string) => {
    setDraftTagId(parseHistoryFilterSelectValue(value))
  }

  const onChangeDraftPaymentMethodId = (value: string) => {
    setDraftPaymentMethodId(parseHistoryFilterSelectValue(value))
  }

  const onOpenAdvancedFilters = () => {
    setDraftCategoryId(categoryId)
    setDraftTagId(tagId)
    setDraftPaymentMethodId(paymentMethodId)
    setIsAdvancedFiltersOpen(true)
  }

  const onCloseAdvancedFilters = () => {
    setIsAdvancedFiltersOpen(false)
  }

  const onClearAdvancedFiltersDraft = () => {
    const emptyAdvancedFilters = createEmptyAdvancedHistoryFilters()
    setDraftCategoryId(emptyAdvancedFilters.categoryId)
    setDraftTagId(emptyAdvancedFilters.tagId)
    setDraftPaymentMethodId(emptyAdvancedFilters.paymentMethodId)
  }

  const onApplyAdvancedFilters = () => {
    setCategoryId(draftCategoryId)
    setTagId(draftTagId)
    setPaymentMethodId(draftPaymentMethodId)
    setIsAdvancedFiltersOpen(false)
  }

  const onClearFilters = () => {
    const emptyFilters = createEmptyHistoryFilters()
    const emptyAdvancedFilters = createEmptyAdvancedHistoryFilters()

    setKindFilter(emptyFilters.kind)
    setSearchQuery(emptyFilters.searchQuery)
    setCategoryId(emptyAdvancedFilters.categoryId)
    setTagId(emptyAdvancedFilters.tagId)
    setPaymentMethodId(emptyAdvancedFilters.paymentMethodId)
    setDraftCategoryId(emptyAdvancedFilters.categoryId)
    setDraftTagId(emptyAdvancedFilters.tagId)
    setDraftPaymentMethodId(emptyAdvancedFilters.paymentMethodId)
  }

  const monthSwipeGesture = usePanGesture({
    activeOffsetX: MONTH_SWIPE_ACTIVE_RANGE_X_PX,
    failOffsetY: MONTH_SWIPE_FAIL_RANGE_Y_PX,
    runOnJS: true,
    onDeactivate: (event) => {
      if (event.canceled) {
        return
      }

      const direction = getMonthSwipeDirection(event.translationX)

      if (direction === 'next') {
        setYearMonth((current) => shiftYearMonth(current, 1))
        return
      }

      if (direction === 'previous') {
        setYearMonth((current) => shiftYearMonth(current, -1))
      }
    },
  })

  const { incomeEntry, expenseEntry } = toTransactionSheetEntries(editingEntry)

  const transactionSheet: TransactionViewModelParams = {
    yearMonth,
    incomeEntry,
    expenseEntry,
    onSaved: onTransactionPersisted,
    onDeleted: onTransactionPersisted,
  }

  const filters = {
    kind: kindFilter,
    searchQuery,
    categoryId,
    tagId,
    paymentMethodId,
  }

  const visibleEntries = filterHistoryEntries(entries, filters)

  return {
    yearMonth,
    monthLabel: formatYearMonthLabel(yearMonth),
    isCurrentMonth: isCurrentYearMonth(yearMonth),
    kindFilter,
    searchQuery,
    categoryId,
    tagId,
    paymentMethodId,
    draftCategoryId,
    draftTagId,
    draftPaymentMethodId,
    categoryOptions,
    tagOptions,
    paymentMethodOptions,
    advancedFilterCount: countAdvancedHistoryFilters({
      categoryId,
      tagId,
      paymentMethodId,
    }),
    showClearButton: hasClearableHistoryFilters(filters),
    isAdvancedFiltersOpen,
    summary,
    entries: visibleEntries,
    isLoading,
    error,
    isTransactionSheetOpen,
    sheetTitle: getTransactionSheetTitle(editingEntry),
    transactionSheet,
    emptyListMessage: getHistoryEmptyListMessage(filters),
    onPressEntry,
    onCloseTransactionSheet,
    onPreviousMonth,
    onNextMonth,
    onGoToCurrentMonth,
    onFilterIncome,
    onFilterExpense,
    onClearKindFilter,
    onChangeSearchQuery,
    onChangeDraftCategoryId,
    onChangeDraftTagId,
    onChangeDraftPaymentMethodId,
    onOpenAdvancedFilters,
    onCloseAdvancedFilters,
    onClearAdvancedFiltersDraft,
    onApplyAdvancedFilters,
    onClearFilters,
    monthSwipeGesture,
  }
}

