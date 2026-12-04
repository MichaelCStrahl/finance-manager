import { toHomeEntries } from '@/src/presentation/home/home.mapper'

function makeIncome(overrides: Partial<Income> = {}): Income {
  return {
    id: 'income-1',
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: 'Mensal',
    createdAt: '2026-08-01T00:00:00.000Z',
    updatedAt: '2026-08-01T00:00:00.000Z',
    ...overrides,
  }
}

function makeExpense(overrides: Partial<Expense> = {}): Expense {
  return {
    id: 'expense-1',
    name: 'Aluguel',
    amountCents: 120_000,
    occurredOn: '2026-08-05',
    recurrenceType: 'indefinite',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    categoryId: 'category-1',
    paymentMethodId: 'payment-method-1',
    comment: 'Apartamento',
    tagIds: ['tag-1'],
    createdAt: '2026-08-05T00:00:00.000Z',
    updatedAt: '2026-08-05T00:00:00.000Z',
    ...overrides,
  }
}

describe('toHomeEntries', () => {
  it('should return an empty list when there are no incomes or expenses', () => {
    expect(toHomeEntries([], [])).toEqual([])
  })

  it('should map an income to a home entry', () => {
    const income = makeIncome()

    expect(toHomeEntries([income], [])).toEqual([
      {
        id: 'income-1',
        kind: 'income',
        name: 'Salário',
        amountCents: 350_000,
        occurredOn: '2026-08-01',
        recurrenceType: 'once',
        recurrenceMonths: null,
        occurrenceAmountOverrides: null,
        comment: 'Mensal',
      },
    ])
  })

  it('should map an expense to a home entry with resolved tag names', () => {
    const expense = makeExpense()
    const tags: Tag[] = [
      {
        id: 'tag-1',
        name: 'Moradia',
        isSystem: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ]

    expect(toHomeEntries([], [expense], tags)).toEqual([
      {
        id: 'expense-1',
        kind: 'expense',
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
        tagNames: ['Moradia'],
      },
    ])
  })

  it('should map an expense with empty tag names when tags are not provided', () => {
    const expense = makeExpense()

    expect(toHomeEntries([], [expense])[0]).toMatchObject({
      tagIds: ['tag-1'],
      tagNames: [],
    })
  })

  it('should omit timestamps that are not part of a home entry', () => {
    const [incomeEntry] = toHomeEntries([makeIncome()], [])
    const [expenseEntry] = toHomeEntries([], [makeExpense()])

    expect(incomeEntry).not.toHaveProperty('createdAt')
    expect(incomeEntry).not.toHaveProperty('updatedAt')
    expect(expenseEntry).not.toHaveProperty('createdAt')
    expect(expenseEntry).not.toHaveProperty('updatedAt')
  })

  it('should sort entries by occurredOn descending', () => {
    const olderIncome = makeIncome({ id: 'income-old', occurredOn: '2026-08-01' })
    const midIncome = makeIncome({ id: 'income-mid', occurredOn: '2026-08-05' })
    const newerExpense = makeExpense({
      id: 'expense-new',
      occurredOn: '2026-08-10',
    })

    const result = toHomeEntries([olderIncome, midIncome], [newerExpense])

    expect(result.map((entry) => entry.id)).toEqual([
      'expense-new',
      'income-mid',
      'income-old',
    ])
  })
})
