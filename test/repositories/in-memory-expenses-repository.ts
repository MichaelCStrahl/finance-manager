import { amountForMonth } from '@/src/domain/amount-for-month'
import { isActiveInMonth } from '@/src/domain/is-active-in-month'
import { ExpensesRepository } from '@/src/application/repositories/expenses-repository'
import { ExpensesTagsRepository } from '@/src/application/repositories/expenses-tags-repository'

export class InMemoryExpensesRepository implements ExpensesRepository {
  public items: Expense[] = []

  constructor(private expensesTagsRepository: ExpensesTagsRepository) { }

  private async hydrate(expense: Expense): Promise<Expense> {
    const expenseTags =
      await this.expensesTagsRepository.findManyByExpenseId(expense.id)

    return {
      ...expense,
      tagIds: expenseTags.map((expenseTag) => expenseTag.tagId),
    }
  }

  private async syncTags(expenseId: string, tagIds: string[]): Promise<void> {
    const uniqueTagIds = [...new Set(tagIds)]
    const current =
      await this.expensesTagsRepository.findManyByExpenseId(expenseId)

    const currentTagIds = current.map((expenseTag) => expenseTag.tagId)

    const newItems = uniqueTagIds
      .filter((tagId) => !currentTagIds.includes(tagId))
      .map((tagId) => ({ expenseId, tagId }))

    const removedItems = current.filter(
      (expenseTag) => !uniqueTagIds.includes(expenseTag.tagId),
    )

    await this.expensesTagsRepository.createMany(newItems)
    await this.expensesTagsRepository.deleteMany(removedItems)
  }

  async create(expense: CreateExpenseData): Promise<Expense> {
    const now = new Date().toISOString()
    const tagIds = expense.tagIds ?? []

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      ...expense,
      recurrenceMonths: expense.recurrenceMonths ?? null,
      comment: expense.comment ?? null,
      occurrenceAmountOverrides: expense.occurrenceAmountOverrides ?? null,
      tagIds: [],
      createdAt: now,
      updatedAt: now,
    }

    this.items.push(newExpense)

    await this.syncTags(newExpense.id, tagIds)

    return this.hydrate(newExpense)
  }

  async update(id: string, expense: UpdateExpenseData): Promise<Expense> {
    const now = new Date().toISOString()

    const index = this.items.findIndex((item) => item.id === id)

    if (index < 0) {
      throw new Error('Expense not found.')
    }

    const current = await this.hydrate(this.items[index])

    const updated: Expense = {
      ...current,
      name: expense.name,
      amountCents: expense.amountCents,
      occurredOn: expense.occurredOn,
      recurrenceType: expense.recurrenceType,
      recurrenceMonths:
        expense.recurrenceMonths !== undefined
          ? expense.recurrenceMonths
          : current.recurrenceMonths,
      categoryId: expense.categoryId,
      paymentMethodId: expense.paymentMethodId,
      comment:
        expense.comment !== undefined ? expense.comment : current.comment,
      occurrenceAmountOverrides:
        expense.occurrenceAmountOverrides !== undefined
          ? expense.occurrenceAmountOverrides
          : current.occurrenceAmountOverrides,
      tagIds: [],
      updatedAt: now,
    }

    this.items[index] = updated

    await this.syncTags(id, expense.tagIds ?? current.tagIds)

    return this.hydrate(updated)
  }

  async findById(id: string): Promise<Expense | null> {
    const expense = this.items.find((item) => item.id === id)

    if (!expense) {
      return null
    }

    return this.hydrate(expense)
  }

  async findManyByCategoryId(categoryId: string): Promise<Expense[]> {
    const expenses = this.items.filter(
      (expense) => expense.categoryId === categoryId,
    )

    const hydrated = await Promise.all(expenses.map((expense) => this.hydrate(expense)))

    return hydrated
  }

  async findManyByPaymentMethodId(
    paymentMethodId: string,
  ): Promise<Expense[]> {
    const expenses = this.items.filter(
      (expense) => expense.paymentMethodId === paymentMethodId,
    )

    return Promise.all(expenses.map((expense) => this.hydrate(expense)))
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id)

    if (index < 0) {
      throw new Error('Expense not found.')
    }

    this.items.splice(index, 1)

    await this.expensesTagsRepository.deleteManyByExpenseId(id)
  }

  async listByMonth(yearMonth: string): Promise<Expense[]> {
    const expenses = this.items.filter((expense) =>
      isActiveInMonth(expense, yearMonth),
    )

    return Promise.all(expenses.map((expense) => this.hydrate(expense)))
  }

  async sumByMonth(yearMonth: string): Promise<number> {
    const expenses = await this.listByMonth(yearMonth)

    return expenses.reduce(
      (total, expense) => total + amountForMonth(expense, yearMonth),
      0,
    )
  }
}
