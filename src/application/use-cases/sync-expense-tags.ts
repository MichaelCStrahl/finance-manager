import type { ExpensesTagsRepository } from '@/src/application/repositories/expenses-tags-repository'
import { planExpenseTagSync } from '@/src/domain/plan-expense-tag-sync'

export async function syncExpenseTags(
  expensesTagsRepository: ExpensesTagsRepository,
  expenseId: string,
  tagIds: string[],
): Promise<void> {
  const currentLinks =
    await expensesTagsRepository.findManyByExpenseId(expenseId)

  const { linksToCreate, linksToDelete } = planExpenseTagSync({
    expenseId,
    desiredTagIds: tagIds,
    currentLinks,
  })

  await expensesTagsRepository.createMany(linksToCreate)
  await expensesTagsRepository.deleteMany(linksToDelete)
}
