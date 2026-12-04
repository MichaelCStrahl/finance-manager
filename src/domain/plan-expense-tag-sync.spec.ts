import { planExpenseTagSync } from '@/src/domain/plan-expense-tag-sync'

describe('planExpenseTagSync', () => {
  it('should create missing links and delete removed ones', () => {
    expect(
      planExpenseTagSync({
        expenseId: 'expense-1',
        desiredTagIds: ['tag-2', 'tag-3'],
        currentLinks: [
          { expenseId: 'expense-1', tagId: 'tag-1' },
          { expenseId: 'expense-1', tagId: 'tag-2' },
        ],
      }),
    ).toEqual({
      linksToCreate: [{ expenseId: 'expense-1', tagId: 'tag-3' }],
      linksToDelete: [{ expenseId: 'expense-1', tagId: 'tag-1' }],
    })
  })

  it('should dedupe desired tag ids', () => {
    expect(
      planExpenseTagSync({
        expenseId: 'expense-1',
        desiredTagIds: ['tag-1', 'tag-1'],
        currentLinks: [],
      }),
    ).toEqual({
      linksToCreate: [{ expenseId: 'expense-1', tagId: 'tag-1' }],
      linksToDelete: [],
    })
  })

  it('should no-op when links already match', () => {
    expect(
      planExpenseTagSync({
        expenseId: 'expense-1',
        desiredTagIds: ['tag-1'],
        currentLinks: [{ expenseId: 'expense-1', tagId: 'tag-1' }],
      }),
    ).toEqual({
      linksToCreate: [],
      linksToDelete: [],
    })
  })
})
