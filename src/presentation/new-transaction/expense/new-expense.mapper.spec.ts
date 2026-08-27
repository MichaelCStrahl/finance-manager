import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import {
  toCreateExpenseRequest,
  toNewExpenseDefaultValues,
} from '@/src/presentation/new-transaction/expense/new-expense.mapper'
import type { NewExpenseFormValues } from '@/src/presentation/new-transaction/expense/new-expense.schema'

function makeFormValues(
  overrides: Partial<NewExpenseFormValues> = {},
): NewExpenseFormValues {
  return {
    name: 'Aluguel',
    amountCents: 120_000,
    occurredOn: '2026-08-26',
    recurrenceType: 'once',
    recurrenceMonths: null,
    comment: '  Apartamento  ',
    categoryId: 'category-1',
    paymentMethodId: 'payment-method-1',
    tagIds: ['tag-1', 'tag-2'],
    ...overrides,
  }
}

describe('toNewExpenseDefaultValues', () => {
  it('should return empty expense form defaults for today', () => {
    expect(toNewExpenseDefaultValues()).toEqual({
      name: '',
      amountCents: 0,
      occurredOn: currentIsoDate(),
      recurrenceType: 'once',
      recurrenceMonths: null,
      comment: '',
      categoryId: '',
      paymentMethodId: '',
      tagIds: [],
    })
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
    })
  })

  it('should map a blank comment to null', () => {
    expect(
      toCreateExpenseRequest(makeFormValues({ comment: '   ' })).comment,
    ).toBeNull()
  })
})
