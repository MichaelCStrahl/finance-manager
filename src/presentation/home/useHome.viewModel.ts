import { useEffect, useState } from 'react'

import { currentYearMonth } from '@/src/shared/utils/current-year-month'
import { formatYearMonthLabel } from '@/src/shared/utils/format-year-month-label'
import { shiftYearMonth } from '@/src/shared/utils/shift-year-month'

import { useDependencies } from '@/src/infra/dependencies'

import {
  useTransactionViewModel,
  type TransactionViewModel,
} from '@/src/presentation/transaction/useTransaction.viewModel'
import { toHomeEntries } from '@/src/presentation/home/home.mapper'
import type { HomeEntry, HomeSummary } from '@/src/presentation/home/home.types'
import { getTransactionSheetTitle } from '@/src/presentation/home/helpers/get-transaction-sheet-title'
import { toTransactionSheetEntries } from '@/src/presentation/home/helpers/to-transaction-sheet-entries'

export type HomeViewModel = {
  yearMonth: string
  monthLabel: string
  summary: HomeSummary | null
  entries: HomeEntry[]
  isLoading: boolean
  error: Error | null
  isTransactionSheetOpen: boolean
  sheetTitle: string
  transaction: TransactionViewModel
  onPressNewTransaction: () => void
  onPressEntry: (entry: HomeEntry) => void
  onCloseTransactionSheet: () => void
  onPreviousMonth: () => void
  onNextMonth: () => void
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
        const [summaryResult, incomesResult, expensesResult] =
          await Promise.all([
            useCases.getMonthSummary.execute({ yearMonth }),
            useCases.listIncomesByMonth.execute({ yearMonth }),
            useCases.listExpensesByMonth.execute({ yearMonth }),
          ])

        if (cancelled) {
          return
        }

        setSummary(summaryResult)
        setEntries(
          toHomeEntries(incomesResult.incomes, expensesResult.expenses),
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

  const onPreviousMonth = () => {
    setYearMonth((current) => shiftYearMonth(current, -1))
  }

  const onNextMonth = () => {
    setYearMonth((current) => shiftYearMonth(current, 1))
  }

  const { incomeEntry, expenseEntry } = toTransactionSheetEntries(editingEntry)

  const transaction = useTransactionViewModel({
    isOpen: isTransactionSheetOpen,
    incomeEntry,
    expenseEntry,
    onSaved: onTransactionPersisted,
    onDeleted: onTransactionPersisted,
  })

  return {
    yearMonth,
    monthLabel: formatYearMonthLabel(yearMonth),
    summary,
    entries,
    isLoading,
    error,
    isTransactionSheetOpen,
    sheetTitle: getTransactionSheetTitle(editingEntry),
    transaction,
    onPressNewTransaction,
    onPressEntry,
    onCloseTransactionSheet,
    onPreviousMonth,
    onNextMonth,
  }
}
