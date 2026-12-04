import { toHomeEntries } from '@/src/presentation/home/home.mapper'
import type { HistoryEntry } from '@/src/presentation/history/history.types'

export const toHistoryEntries = (
  incomes: Income[],
  expenses: Expense[],
  tags: Tag[] = [],
): HistoryEntry[] => {
  return toHomeEntries(incomes, expenses, tags)
}
