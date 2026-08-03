import type { HomeEntry } from '@/src/presentation/home/home.types'

export const toHomeEntries = (
  incomes: Income[],
  expenses: Expense[],
): HomeEntry[] => {
  const incomeEntries: HomeEntry[] = incomes.map((income) => ({
    id: income.id,
    kind: 'income',
    name: income.name,
    amountCents: income.amountCents,
    occurredOn: income.occurredOn,
    recurrenceType: income.recurrenceType,
    recurrenceMonths: income.recurrenceMonths,
  }))

  const expenseEntries: HomeEntry[] = expenses.map((expense) => ({
    id: expense.id,
    kind: 'expense',
    name: expense.name,
    amountCents: expense.amountCents,
    occurredOn: expense.occurredOn,
    recurrenceType: expense.recurrenceType,
    recurrenceMonths: expense.recurrenceMonths,
  }))

  return [...incomeEntries, ...expenseEntries].sort((left, right) =>
    right.occurredOn.localeCompare(left.occurredOn),
  )
}
