import { useEffect, useState } from 'react'

import { currentYearMonth } from '@/src/shared/utils/current-year-month'
import { formatYearMonthLabel } from '@/src/shared/utils/format-year-month-label'

import { useDependencies } from '@/src/infra/dependencies'

import { toHomeEntries } from '@/src/presentation/home/home.mapper'
import type {
  HomeEntry,
  HomeSummary,
  HomeViewModel,
} from '@/src/presentation/home/home.types'
import { getTransactionSheetTitle } from '@/src/presentation/home/helpers/get-transaction-sheet-title'
import { toTransactionSheetEntries } from '@/src/presentation/home/helpers/to-transaction-sheet-entries'
import {
  filterHomeEntriesByKind,
  type HomeEntryKindFilter,
} from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import { getHomeEmptyListMessage } from '@/src/presentation/home/helpers/get-home-empty-list-message'
import type { TransactionViewModelParams } from '@/src/presentation/transaction/transaction.types'

export type { HomeViewModel } from '@/src/presentation/home/home.types'

/**
 * Home ViewModel: current-month summary + entries (no month navigation).
 */
export const useHomeViewModel = (): HomeViewModel => {
  const { useCases } = useDependencies()

  const yearMonth = currentYearMonth()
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

  const onFilterIncome = () => {
    setKindFilter('income')
  }

  const onFilterExpense = () => {
    setKindFilter('expense')
  }

  const onClearKindFilter = () => {
    setKindFilter('all')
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

  return {
    yearMonth,
    monthLabel: formatYearMonthLabel(yearMonth),
    kindFilter,
    summary,
    entries: visibleEntries,
    isLoading,
    error,
    isTransactionSheetOpen,
    sheetTitle: getTransactionSheetTitle(editingEntry),
    transactionSheet,
    emptyListMessage: getHomeEmptyListMessage(kindFilter),
    onPressNewTransaction,
    onPressEntry,
    onCloseTransactionSheet,
    onFilterIncome,
    onFilterExpense,
    onClearKindFilter,
  }
}
