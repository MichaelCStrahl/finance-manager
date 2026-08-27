import { newExpenseFormSchema } from '@/src/presentation/new-transaction/expense/new-expense.schema'

describe('newExpenseFormSchema', () => {
  const validExpense = {
    name: 'Aluguel',
    amountCents: 120_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once' as const,
    recurrenceMonths: null,
    comment: '',
    categoryId: 'category-1',
    paymentMethodId: 'payment-method-1',
    tagIds: ['tag-1'],
  }

  it('should accept a valid once expense with tags', () => {
    expect(newExpenseFormSchema.parse(validExpense)).toEqual(validExpense)
  })

  it('should require categoryId', () => {
    expect(
      newExpenseFormSchema.safeParse({ ...validExpense, categoryId: '' }).success,
    ).toBe(false)
  })

  it('should require paymentMethodId', () => {
    expect(
      newExpenseFormSchema.safeParse({
        ...validExpense,
        paymentMethodId: '',
      }).success,
    ).toBe(false)
  })
})
