import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import {
  toCreateExpenseRequest,
  toExpenseDefaultValues,
  toExpenseFormValues,
  toUpdateExpenseRequest,
} from '@/src/presentation/transaction/expense/expense.mapper'
import type { ExpenseFormEntry } from '@/src/presentation/transaction/expense/expense.types'
import type { ExpenseFormValues } from '@/src/presentation/transaction/expense/expense.schema'

function makeFormValues(
  overrides: Partial<ExpenseFormValues> = {},
): ExpenseFormValues {
  return {
    name: 'Aluguel',
    amountCents: 120_000,
    occurredOn: '2026-08-26',
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: '  Apartamento  ',
    categoryId: 'category-1',
    paymentMethodId: 'payment-method-1',
    tagIds: ['tag-1', 'tag-2'],
    ...overrides,
  }
}

function makeExpenseEntry(
  overrides: Partial<ExpenseFormEntry> = {},
): ExpenseFormEntry {
  return {
    id: 'expense-1',
    name: 'Aluguel',
    amountCents: 120_000,
    occurredOn: '2026-08-05',
    recurrenceType: 'indefinite',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: 'Apartamento',
    categoryId: 'category-1',
    paymentMethodId: 'payment-method-1',
    tagIds: ['tag-1'],
    ...overrides,
  }
}

describe('toExpenseDefaultValues', () => {
  it('should return empty expense form defaults for today', () => {
    expect(toExpenseDefaultValues()).toEqual({
      name: '',
      amountCents: 0,
      occurredOn: currentIsoDate(),
      recurrenceType: 'once',
      recurrenceMonths: null,
      occurrenceAmountOverrides: null,
      comment: '',
      categoryId: '',
      paymentMethodId: '',
      tagIds: [],
    })
  })
})

describe('toExpenseFormValues', () => {
  it('should map an expense entry to form values', () => {
    expect(toExpenseFormValues(makeExpenseEntry())).toEqual({
      name: 'Aluguel',
      amountCents: 120_000,
      occurredOn: '2026-08-05',
      recurrenceType: 'indefinite',
      recurrenceMonths: null,
      occurrenceAmountOverrides: null,
      comment: 'Apartamento',
      categoryId: 'category-1',
      paymentMethodId: 'payment-method-1',
      tagIds: ['tag-1'],
    })
  })

  it('should map a null comment to an empty string', () => {
    expect(
      toExpenseFormValues(makeExpenseEntry({ comment: null })).comment,
    ).toBe('')
  })
})

describe('toCreateExpenseRequest', () => {
  it('should map form values to a create-expense request', () => {
    expect(toCreateExpenseRequest(makeFormValues())).toEqual({
      name: 'Aluguel',
      amountCents: 120_000,
      occurredOn: '2026-08-26',
      recurrenceType: 'once',
      recurrenceMonths: null,
      categoryId: 'category-1',
      paymentMethodId: 'payment-method-1',
      tagIds: ['tag-1', 'tag-2'],
      comment: 'Apartamento',
      occurrenceAmountOverrides: null,
    })
  })

  it('should keep occurrence overrides for fixed recurrence', () => {
    expect(
      toCreateExpenseRequest(
        makeFormValues({
          recurrenceType: 'fixed',
          recurrenceMonths: 3,
          occurrenceAmountOverrides: { '2026-08': 3400 },
        }),
      ).occurrenceAmountOverrides,
    ).toEqual({ '2026-08': 3400 })
  })

  it('should map a blank comment to null', () => {
    expect(
      toCreateExpenseRequest(makeFormValues({ comment: '   ' })).comment,
    ).toBeNull()
  })
})

describe('toUpdateExpenseRequest', () => {
  it('should map form values to an update-expense request with id', () => {
    expect(toUpdateExpenseRequest('expense-1', makeFormValues())).toEqual({
      id: 'expense-1',
      name: 'Aluguel',
      amountCents: 120_000,
      occurredOn: '2026-08-26',
      recurrenceType: 'once',
      recurrenceMonths: null,
      categoryId: 'category-1',
      paymentMethodId: 'payment-method-1',
      tagIds: ['tag-1', 'tag-2'],
      comment: 'Apartamento',
      occurrenceAmountOverrides: null,
    })
  })
})
