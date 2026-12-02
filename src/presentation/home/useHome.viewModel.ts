import { useEffect, useState } from 'react'
import { usePanGesture, type PanGesture } from 'react-native-gesture-handler'

import { currentYearMonth } from '@/src/shared/utils/current-year-month'
import { formatYearMonthLabel } from '@/src/shared/utils/format-year-month-label'
import { isCurrentYearMonth } from '@/src/shared/utils/is-current-year-month'
import { shiftYearMonth } from '@/src/shared/utils/shift-year-month'

import { useDependencies } from '@/src/infra/dependencies'

import type { TransactionViewModelParams } from '@/src/presentation/transaction/transaction.types'
import { toHomeEntries } from '@/src/presentation/home/home.mapper'
import type { HomeEntry, HomeSummary } from '@/src/presentation/home/home.types'
import { getTransactionSheetTitle } from '@/src/presentation/home/helpers/get-transaction-sheet-title'
import { toTransactionSheetEntries } from '@/src/presentation/home/helpers/to-transaction-sheet-entries'
import { getMonthSwipeDirection } from '@/src/presentation/home/helpers/get-month-swipe-direction'
import {
  filterHomeEntriesByKind,
  type HomeEntryKindFilter,
} from '@/src/presentation/home/helpers/filter-home-entries-by-kind'

// Horizontal drags are recognized only while they stay inside this X range; vertical drags beyond it cancel the swipe.
const MONTH_SWIPE_ACTIVE_RANGE_X_PX: [number, number] = [-16, 16]
const MONTH_SWIPE_FAIL_RANGE_Y_PX: [number, number] = [-16, 16]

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

/**
 * Home ViewModel (§6.1):
 * month summary + entries list + transaction sheet.
 */
export const useHomeViewModel = (): HomeViewModel => {
  const { useCases } = useDependencies()

  const [yearMonth, setYearMonth] = useState(() => currentYearMonth())
  const [summary, setSummary] = useState<HomeSummary | null>(null)
  const [entries, setEntries] = useState<HomeEntry[]>([])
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
        const [summaryResult, incomesResult, expensesResult, tagsResult] =
          await Promise.all([
            useCases.getMonthSummary.execute({ yearMonth }),
            useCases.listIncomesByMonth.execute({ yearMonth }),
            useCases.listExpensesByMonth.execute({ yearMonth }),
            useCases.listTags.execute(),
          ])

        if (cancelled) {
          return
        }

        setSummary(summaryResult)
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

  useEffect(() => {
    setKindFilter('all')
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

  const onPressNewTransaction = () => {
    setEditingEntry(null)
    setIsTransactionSheetOpen(true)
  }

  const onPressEntry = (entry: HomeEntry) => {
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

  const visibleEntries = filterHomeEntriesByKind(entries, kindFilter)

  let emptyListMessage = 'Nenhum lançamento neste mês.'

  if (kindFilter === 'income') {
    emptyListMessage = 'Nenhuma receita neste mês.'
  }

  if (kindFilter === 'expense') {
    emptyListMessage = 'Nenhuma despesa neste mês.'
  }

  return {
    yearMonth,
    monthLabel: formatYearMonthLabel(yearMonth),
    isCurrentMonth: isCurrentYearMonth(yearMonth),
    kindFilter,
    summary,
    entries: visibleEntries,
    isLoading,
    error,
    isTransactionSheetOpen,
    sheetTitle: getTransactionSheetTitle(editingEntry),
    transactionSheet,
    emptyListMessage,
    onPressNewTransaction,
    onPressEntry,
    onCloseTransactionSheet,
    onPreviousMonth,
    onNextMonth,
    onGoToCurrentMonth,
    onFilterIncome,
    onFilterExpense,
    onClearKindFilter,
    monthSwipeGesture,
  }
}
