import type {
  HomeEntry,
  HomeExpenseEntry,
  HomeIncomeEntry,
} from '@/src/presentation/home/home.types'
import { resolveHomeExpenseTagNames } from '@/src/presentation/home/helpers/resolve-home-expense-tag-names'

export const toHomeEntries = (
  incomes: Income[],
  expenses: Expense[],
  tags: Tag[] = [],
): HomeEntry[] => {
  const tagsById = new Map(tags.map((tag) => [tag.id, tag.name]))

  const incomeEntries: HomeIncomeEntry[] = incomes.map((income) => ({
    id: income.id,
    kind: 'income',
    name: income.name,
    amountCents: income.amountCents,
    occurredOn: income.occurredOn,
    recurrenceType: income.recurrenceType,
    recurrenceMonths: income.recurrenceMonths,
    occurrenceAmountOverrides: income.occurrenceAmountOverrides,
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
    occurrenceAmountOverrides: expense.occurrenceAmountOverrides,
    comment: expense.comment,
    categoryId: expense.categoryId,
    paymentMethodId: expense.paymentMethodId,
    tagIds: expense.tagIds,
    tagNames: resolveHomeExpenseTagNames(expense.tagIds, tagsById),
  }))

  return [...incomeEntries, ...expenseEntries].sort((left, right) =>
    right.occurredOn.localeCompare(left.occurredOn),
  )
}
