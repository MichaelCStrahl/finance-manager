import { expenseFormSchema } from '@/src/presentation/transaction/expense/expense.schema'

describe('expenseFormSchema', () => {
  const validExpense = {
    name: 'Aluguel',
    amountCents: 120_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once' as const,
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: '',
    categoryId: 'category-1',
    paymentMethodId: 'payment-method-1',
    tagIds: ['tag-1'],
  }

  it('should accept a valid once expense with tags', () => {
    expect(expenseFormSchema.parse(validExpense)).toEqual(validExpense)
  })

  it('should require categoryId', () => {
    expect(
      expenseFormSchema.safeParse({ ...validExpense, categoryId: '' }).success,
    ).toBe(false)
  })

  it('should require paymentMethodId', () => {
    expect(
      expenseFormSchema.safeParse({
        ...validExpense,
        paymentMethodId: '',
      }).success,
    ).toBe(false)
  })
})
