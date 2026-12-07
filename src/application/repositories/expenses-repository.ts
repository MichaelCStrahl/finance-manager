export interface ExpensesRepository {
  create(expense: CreateExpenseData): Promise<Expense>
  update(id: string, expense: UpdateExpenseData): Promise<Expense>
  findById(id: string): Promise<Expense | null>
  findManyByCategoryId(categoryId: string): Promise<Expense[]>
  findManyByPaymentMethodId(paymentMethodId: string): Promise<Expense[]>
  delete(id: string): Promise<void>
  listAll(): Promise<Expense[]>
  listByMonth(yearMonth: string): Promise<Expense[]>
  sumByMonth(yearMonth: string): Promise<number>
}
