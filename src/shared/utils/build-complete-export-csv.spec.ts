import { buildCompleteExportCsv } from '@/src/shared/utils/build-complete-export-csv'

describe('buildCompleteExportCsv', () => {
  it('includes BOM, header and entity rows with named columns aligned', () => {
    const csv = buildCompleteExportCsv({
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
      paymentMethods: [],
      incomes: [
        {
          id: 'inc-1',
          name: 'Salário',
          amountCents: 100050,
          occurredOn: '2026-01-05',
          recurrenceType: 'once',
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
          recurrenceType: 'indefinite',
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
    })

    expect(csv.startsWith('\uFEFF')).toBe(true)
    expect(csv).toContain('entity,id,name,amountCents')
    expect(csv).toContain('category,cat-1,Moradia')
    expect(csv).toContain('tag,tag-1,Fixo')
    expect(csv).toContain('income,inc-1,Salário,100050')
    expect(csv).toContain('expense,exp-1,Aluguel,50000')
    expect(csv).toContain(',cat-1,pm-1,tag-1,')
    expect(csv).toContain('expense_tag,,,,,,,,,,,,,,,exp-1,tag-1,,')
  })
})
