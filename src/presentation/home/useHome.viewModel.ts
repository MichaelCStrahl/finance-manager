import { Alert } from 'react-native'
import { useEffect, useState } from 'react'

import { currentYearMonth } from '@/src/shared/utils/current-year-month'
import { formatMonthLabel } from '@/src/shared/utils/format-month-label'

import { useDependencies } from '@/src/infra/dependencies'

import type {
  HomeEntry,
  HomeSummary,
} from '@/src/presentation/home/home.types'
import { toHomeEntries } from '@/src/presentation/home/home.mapper'

/**
 * ViewModel da Home (§6.1):
 * resumo do mês + lista unificada de lançamentos.
 */
export const useHomeViewModel = () => {
  const { useCases } = useDependencies()

  const [yearMonth] = useState(() => currentYearMonth())
  const [monthLabel] = useState(() => formatMonthLabel())
  const [summary, setSummary] = useState<HomeSummary | null>(null)
  const [entries, setEntries] = useState<HomeEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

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
    // Bottom Sheet (§6.2) na próxima etapa
    Alert.alert('Nova transação', 'O cadastro via Bottom Sheet vem a seguir.')
  }

  return {
    yearMonth,
    monthLabel,
    summary,
    entries,
    isLoading,
    error,
    reload: () => setReloadToken((token) => token + 1),
    onPressNewTransaction,
  }
}
