import { toHomeCategoryBreakdown } from '@/src/presentation/home/helpers/to-home-category-breakdown'
import type { HomeEntry } from '@/src/presentation/home/home.types'

const categories: Category[] = [
  {
    id: 'cat-fixed',
    name: 'Custos fixos',
    color: null,
    isSystem: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'cat-personal',
    name: 'Custos pessoais',
    color: null,
    isSystem: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
]

function makeExpenseEntry(
  overrides: Partial<Extract<HomeEntry, { kind: 'expense' }>> & {
    id: string
    categoryId: string
    amountCents: number
  },
): Extract<HomeEntry, { kind: 'expense' }> {
  return {
    kind: 'expense',
    name: overrides.name ?? overrides.id,
    occurredOn: overrides.occurredOn ?? '2026-12-10',
    recurrenceType: overrides.recurrenceType ?? 'once',
    recurrenceMonths: overrides.recurrenceMonths ?? null,
    occurrenceAmountOverrides: overrides.occurrenceAmountOverrides ?? null,
    comment: overrides.comment ?? null,
    paymentMethodId: overrides.paymentMethodId ?? 'pm-1',
    tagIds: overrides.tagIds ?? [],
    tagNames: overrides.tagNames ?? [],
    id: overrides.id,
    categoryId: overrides.categoryId,
    amountCents: overrides.amountCents,
  }
}

describe('toHomeCategoryBreakdown', () => {
  it('returns an empty list when there are no expenses', () => {
    const entries: HomeEntry[] = [
      {
        id: 'income-1',
        kind: 'income',
        name: 'Salário',
        amountCents: 100_000,
        occurredOn: '2026-12-01',
        recurrenceType: 'once',
        recurrenceMonths: null,
        occurrenceAmountOverrides: null,
        comment: null,
      },
    ]

    expect(toHomeCategoryBreakdown(entries, categories, '2026-12')).toEqual([])
  })

  it('groups expenses by category with totals and percent', () => {
    const entries: HomeEntry[] = [
      makeExpenseEntry({
        id: 'e1',
        categoryId: 'cat-fixed',
        amountCents: 70_000,
        name: 'Aluguel',
        occurredOn: '2026-12-05',
      }),
      makeExpenseEntry({
        id: 'e2',
        categoryId: 'cat-personal',
        amountCents: 30_000,
        name: 'Mercado',
        occurredOn: '2026-12-08',
      }),
      makeExpenseEntry({
        id: 'e3',
        categoryId: 'cat-fixed',
        amountCents: 10_000,
        name: 'Condomínio',
        occurredOn: '2026-12-12',
      }),
    ]

    expect(toHomeCategoryBreakdown(entries, categories, '2026-12')).toEqual([
      {
        categoryId: 'cat-fixed',
        categoryName: 'Custos fixos',
        totalCents: 80_000,
        percent: 73,
        entryCount: 2,
        entries: [
          expect.objectContaining({ id: 'e3' }),
          expect.objectContaining({ id: 'e1' }),
        ],
      },
      {
        categoryId: 'cat-personal',
        categoryName: 'Custos pessoais',
        totalCents: 30_000,
        percent: 27,
        entryCount: 1,
        entries: [expect.objectContaining({ id: 'e2' })],
      },
    ])
  })

  it('uses amountForMonth for fixed installments with overrides', () => {
    const entries: HomeEntry[] = [
      makeExpenseEntry({
        id: 'e-fixed',
        categoryId: 'cat-fixed',
        amountCents: 10_000,
        recurrenceType: 'fixed',
        recurrenceMonths: 3,
        occurredOn: '2026-12-01',
        occurrenceAmountOverrides: {
          '2026-12': 12_500,
        },
      }),
    ]

    expect(toHomeCategoryBreakdown(entries, categories, '2026-12')).toEqual([
      expect.objectContaining({
        categoryId: 'cat-fixed',
        totalCents: 12_500,
        percent: 100,
      }),
    ])
  })

  it('falls back when the category is missing from the lookup', () => {
    const entries: HomeEntry[] = [
      makeExpenseEntry({
        id: 'e-orphan',
        categoryId: 'missing',
        amountCents: 5_000,
      }),
    ]

    expect(toHomeCategoryBreakdown(entries, [], '2026-12')).toEqual([
      expect.objectContaining({
        categoryId: 'missing',
        categoryName: 'Categoria desconhecida',
        totalCents: 5_000,
        percent: 100,
      }),
    ])
  })
})
