import type {
  HomeEntry,
  HomeExpenseEntry,
  HomeIncomeEntry,
} from '@/src/presentation/home/home.types'

export function toTransactionSheetEntries(entry: HomeEntry | null): {
  incomeEntry: HomeIncomeEntry | null
  expenseEntry: HomeExpenseEntry | null
} {
  if (entry == null) {
    return {
      incomeEntry: null,
      expenseEntry: null,
    }
  }

  if (entry.kind === 'income') {
    return {
      incomeEntry: entry,
      expenseEntry: null,
    }
  }

  return {
    incomeEntry: null,
    expenseEntry: entry,
  }
}
