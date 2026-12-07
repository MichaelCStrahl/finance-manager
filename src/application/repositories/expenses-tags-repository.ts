export interface ExpensesTagsRepository {
  findManyByExpenseId(expenseId: string): Promise<ExpenseTag[]>
  findManyByTagId(tagId: string): Promise<ExpenseTag[]>
  listAll(): Promise<ExpenseTag[]>
  createMany(expenseTags: CreateExpenseTagData[]): Promise<void>
  deleteMany(expenseTags: ExpenseTag[]): Promise<void>
  deleteManyByExpenseId(expenseId: string): Promise<void>
}
