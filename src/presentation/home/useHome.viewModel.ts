import { useEffect, useState } from 'react'

import { currentYearMonth } from '@/src/shared/utils/current-year-month'
import { formatMonthLabel } from '@/src/shared/utils/format-month-label'

import { useDependencies } from '@/src/infra/dependencies'

import type {
  HomeEntry,
  HomeSummary,
} from '@/src/presentation/home/home.types'
import { toHomeEntries } from '@/src/presentation/home/home.mapper'

export type HomeViewModel = {
  yearMonth: string
  monthLabel: string
  summary: HomeSummary | null
  entries: HomeEntry[]
  isLoading: boolean
  error: Error | null
  isNewTransactionSheetOpen: boolean
  reload: () => void
  onPressNewTransaction: () => void
  onCloseNewTransactionSheet: () => void
}

/**
 * Home ViewModel (§6.1):
 * month summary + unified entries list.
 */
export const useHomeViewModel = (): HomeViewModel => {
  const { useCases } = useDependencies()

  const [yearMonth] = useState(() => currentYearMonth())
  const [monthLabel] = useState(() => formatMonthLabel())
  const [summary, setSummary] = useState<HomeSummary | null>(null)
  const [entries, setEntries] = useState<HomeEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [reloadToken, setReloadToken] = useState(0)
  const [isNewTransactionSheetOpen, setIsNewTransactionSheetOpen] =
    useState(false)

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

  const onPressNewTransaction = () => {
    setIsNewTransactionSheetOpen(true)
  }

  const onCloseNewTransactionSheet = () => {
    setIsNewTransactionSheetOpen(false)
  }

  return {
    yearMonth,
    monthLabel,
    summary,
    entries,
    isLoading,
    error,
    isNewTransactionSheetOpen,
    reload: () => setReloadToken((token) => token + 1),
    onPressNewTransaction,
    onCloseNewTransactionSheet,
  }
}
