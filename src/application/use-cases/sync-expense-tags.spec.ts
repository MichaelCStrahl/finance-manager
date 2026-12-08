import { syncExpenseTags } from '@/src/application/use-cases/sync-expense-tags'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'

describe('syncExpenseTags', () => {
  it('creates and deletes links according to the plan', async () => {
    const expensesTagsRepository = new InMemoryExpensesTagsRepository()

    await expensesTagsRepository.createMany([
      {
        expenseId: 'expense-1',
        tagId: 'tag-old',
      },
    ])

    await syncExpenseTags(expensesTagsRepository, 'expense-1', ['tag-new'])

    const links = await expensesTagsRepository.findManyByExpenseId('expense-1')

    expect(links).toHaveLength(1)
    expect(links[0]?.tagId).toBe('tag-new')
  })
})
