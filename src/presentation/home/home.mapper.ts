import type {
  HomeEntry,
  HomeExpenseEntry,
  HomeIncomeEntry,
} from '@/src/presentation/home/home.types'

export const toHomeEntries = (
  incomes: Income[],
  expenses: Expense[],
): HomeEntry[] => {
  const incomeEntries: HomeIncomeEntry[] = incomes.map((income) => ({
    id: income.id,
    kind: 'income',
    name: income.name,
    amountCents: income.amountCents,
    occurredOn: income.occurredOn,
    recurrenceType: income.recurrenceType,
    recurrenceMonths: income.recurrenceMonths,
    comment: income.comment,
  }))

  const expenseEntries: HomeExpenseEntry[] = expenses.map((expense) => ({
    id: expense.id,
    kind: 'expense',
    name: expense.name,
    amountCents: expense.amountCents,
    occurredOn: expense.occurredOn,
    recurrenceType: expense.recurrenceType,
    recurrenceMonths: expense.recurrenceMonths,
    comment: expense.comment,
    categoryId: expense.categoryId,
    paymentMethodId: expense.paymentMethodId,
    tagIds: expense.tagIds,
  }))

  return [...incomeEntries, ...expenseEntries].sort((left, right) =>
    right.occurredOn.localeCompare(left.occurredOn),
  )
}
