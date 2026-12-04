import { toTransactionSheetEntries } from '@/src/presentation/home/helpers/to-transaction-sheet-entries'
import type { HomeExpenseEntry, HomeIncomeEntry } from '@/src/presentation/home/home.types'

function makeIncomeEntry(): HomeIncomeEntry {
  return {
    id: 'income-1',
    kind: 'income',
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: null,
  }
}

function makeExpenseEntry(): HomeExpenseEntry {
  return {
    id: 'expense-1',
    kind: 'expense',
    name: 'Aluguel',
    amountCents: 120_000,
    occurredOn: '2026-08-05',
    recurrenceType: 'indefinite',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: null,
    categoryId: 'category-1',
    paymentMethodId: 'payment-method-1',
    tagIds: [],
    tagNames: [],
  }
}

describe('toTransactionSheetEntries', () => {
  it('should return null entries when there is no editing entry', () => {
    expect(toTransactionSheetEntries(null)).toEqual({
      incomeEntry: null,
      expenseEntry: null,
    })
  })

  it('should map an income home entry to the income sheet entry', () => {
    const incomeEntry = makeIncomeEntry()

    expect(toTransactionSheetEntries(incomeEntry)).toEqual({
      incomeEntry,
      expenseEntry: null,
    })
  })

  it('should map an expense home entry to the expense sheet entry', () => {
    const expenseEntry = makeExpenseEntry()

    expect(toTransactionSheetEntries(expenseEntry)).toEqual({
      incomeEntry: null,
      expenseEntry,
    })
  })
})
