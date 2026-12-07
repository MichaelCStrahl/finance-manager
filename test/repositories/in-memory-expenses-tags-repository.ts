import { ExpensesTagsRepository } from '@/src/application/repositories/expenses-tags-repository'

export class InMemoryExpensesTagsRepository implements ExpensesTagsRepository {
  public items: ExpenseTag[] = []

  async findManyByExpenseId(expenseId: string): Promise<ExpenseTag[]> {
    return this.items.filter((item) => item.expenseId === expenseId)
  }

  async findManyByTagId(tagId: string): Promise<ExpenseTag[]> {
    return this.items.filter((item) => item.tagId === tagId)
  }

  async listAll(): Promise<ExpenseTag[]> {
    return [...this.items]
  }

  async createMany(expenseTags: CreateExpenseTagData[]): Promise<void> {
    this.items.push(...expenseTags)
  }

  async deleteMany(expenseTags: ExpenseTag[]): Promise<void> {
    this.items = this.items.filter(
      (item) =>
        !expenseTags.some(
          (expenseTag) =>
            expenseTag.expenseId === item.expenseId &&
            expenseTag.tagId === item.tagId,
        ),
    )
  }

  async deleteManyByExpenseId(expenseId: string): Promise<void> {
    this.items = this.items.filter((item) => item.expenseId !== expenseId)
  }
}
