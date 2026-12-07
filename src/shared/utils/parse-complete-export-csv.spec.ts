import { buildCompleteExportCsv } from '@/src/shared/utils/build-complete-export-csv'
import { parseCompleteExportCsv } from '@/src/shared/utils/parse-complete-export-csv'

describe('parseCompleteExportCsv', () => {
  it('round-trips a complete export csv', () => {
    const input = {
      categories: [
        {
          id: 'cat-1',
          name: 'Moradia',
          color: null,
          isSystem: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
      tags: [
        {
          id: 'tag-1',
          name: 'Fixo',
          isSystem: false,
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
      paymentMethods: [
        {
          id: 'pm-1',
          name: 'PIX',
          slug: 'pix',
          isSystem: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
      incomes: [
        {
          id: 'inc-1',
          name: 'Salário',
          amountCents: 100050,
          occurredOn: '2026-01-05',
          recurrenceType: 'once' as const,
          recurrenceMonths: null,
          comment: null,
          occurrenceAmountOverrides: null,
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
      expenses: [
        {
          id: 'exp-1',
          name: 'Aluguel',
          amountCents: 50000,
          occurredOn: '2026-01-10',
          recurrenceType: 'indefinite' as const,
          recurrenceMonths: null,
          categoryId: 'cat-1',
          paymentMethodId: 'pm-1',
          comment: null,
          occurrenceAmountOverrides: null,
          tagIds: ['tag-1'],
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
      expenseTags: [{ expenseId: 'exp-1', tagId: 'tag-1' }],
    }

    const parsed = parseCompleteExportCsv(buildCompleteExportCsv(input))

    expect(parsed).toEqual(input)
  })

  it('rejects an unknown header', () => {
    expect(() => parseCompleteExportCsv('a,b\n1,2\n')).toThrow(
      'CSV backup header does not match the app export format.',
    )
  })
})
