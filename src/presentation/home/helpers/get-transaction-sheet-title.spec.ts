import type { HomeExpenseEntry, HomeIncomeEntry } from '@/src/presentation/home/home.types'
import { getTransactionSheetTitle } from '@/src/presentation/home/helpers/get-transaction-sheet-title'

function makeIncomeEntry(): HomeIncomeEntry {
  return {
    id: 'income-1',
    kind: 'income',
    name: 'Salário',
    amountCents: 100000,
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
    amountCents: 50000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: null,
    categoryId: 'category-1',
    paymentMethodId: 'pm-1',
    tagIds: [],
    tagNames: [],
  }
}

describe('getTransactionSheetTitle', () => {
  it('should return the create title when there is no editing entry', () => {
    expect(getTransactionSheetTitle(null)).toBe('Nova transação')
  })

  it('should return the edit title when there is an editing entry', () => {
    expect(getTransactionSheetTitle(makeIncomeEntry())).toBe('Editar transação')
    expect(getTransactionSheetTitle(makeExpenseEntry())).toBe(
      'Editar transação',
    )
  })
})
