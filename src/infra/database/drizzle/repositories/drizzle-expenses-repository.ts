import { eq, sql } from 'drizzle-orm'
import { randomUUID } from 'expo-crypto'

import { amountForMonth } from '@/src/domain/amount-for-month'
import { isActiveInMonth } from '@/src/domain/is-active-in-month'
import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { expenses } from '@/src/infra/database/drizzle/schema/expenses'
import { ExpenseMapper } from '@/src/infra/database/drizzle/mappers/expense-mapper'
import type { ExpenseRow } from '@/src/infra/database/drizzle/mappers/expense-mapper'
import { ExpensesRepository } from '@/src/application/repositories/expenses-repository'
import { ExpensesTagsRepository } from '@/src/application/repositories/expenses-tags-repository'
import { serializeOccurrenceAmountOverrides } from '@/src/shared/utils/serialize-occurrence-amount-overrides'

export class DrizzleExpensesRepository implements ExpensesRepository {
  constructor(
    private db: DrizzleDb,
    private expensesTagsRepository: ExpensesTagsRepository,
  ) { }

  private async hydrate(row: ExpenseRow): Promise<Expense> {
    const expenseTags =
      await this.expensesTagsRepository.findManyByExpenseId(row.id)

    return ExpenseMapper.toDomain(
      row,
      expenseTags.map((expenseTag) => expenseTag.tagId),
    )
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

    const [row] = await this.db
      .insert(expenses)
      .values({
        id: randomUUID(),
        name: expense.name,
        amountCents: expense.amountCents,
        occurredOn: expense.occurredOn,
        recurrenceType: expense.recurrenceType,
        recurrenceMonths: expense.recurrenceMonths ?? null,
        categoryId: expense.categoryId,
        paymentMethodId: expense.paymentMethodId,
        comment: expense.comment ?? null,
        occurrenceAmountOverrides: serializeOccurrenceAmountOverrides(
          expense.occurrenceAmountOverrides,
        ),
        createdAt: now,
        updatedAt: now,
      })
      .returning()

    await this.syncTags(row.id, tagIds)

    return this.hydrate(row)
  }

  async update(id: string, expense: UpdateExpenseData): Promise<Expense> {
    const current = await this.findById(id)

    if (!current) {
      throw new Error('Expense not found.')
    }

    const now = new Date().toISOString()
    const nextOverrides =
      expense.occurrenceAmountOverrides !== undefined
        ? expense.occurrenceAmountOverrides
        : current.occurrenceAmountOverrides

    const [row] = await this.db
      .update(expenses)
      .set({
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
          serializeOccurrenceAmountOverrides(nextOverrides),
        updatedAt: now,
      })
      .where(eq(expenses.id, id))
      .returning()

    await this.syncTags(id, expense.tagIds ?? current.tagIds)

    return this.hydrate(row)
  }

  async findById(id: string): Promise<Expense | null> {
    const [row] = await this.db
      .select()
      .from(expenses)
      .where(eq(expenses.id, id))
      .limit(1)

    if (!row) {
      return null
    }

    return this.hydrate(row)
  }

  async findManyByCategoryId(categoryId: string): Promise<Expense[]> {
    const rows = await this.db
      .select()
      .from(expenses)
      .where(eq(expenses.categoryId, categoryId))

    return Promise.all(rows.map((row) => this.hydrate(row)))
  }

  async findManyByPaymentMethodId(
    paymentMethodId: string,
  ): Promise<Expense[]> {
    const rows = await this.db
      .select()
      .from(expenses)
      .where(eq(expenses.paymentMethodId, paymentMethodId))

    return Promise.all(rows.map((row) => this.hydrate(row)))
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.db
      .delete(expenses)
      .where(eq(expenses.id, id))
      .returning({ id: expenses.id })

    if (deleted.length === 0) {
      throw new Error('Expense not found.')
    }

    // FK cascade também remove expense_tags; mantém simetria com in-memory.
    await this.expensesTagsRepository.deleteManyByExpenseId(id)
  }

  async listByMonth(yearMonth: string): Promise<Expense[]> {
    const rows = await this.db
      .select()
      .from(expenses)
      .where(sql`substr(${expenses.occurredOn}, 1, 7) <= ${yearMonth}`)

    const active = rows.filter((row) => isActiveInMonth(row, yearMonth))

    return Promise.all(active.map((row) => this.hydrate(row)))
  }

  async sumByMonth(yearMonth: string): Promise<number> {
    const items = await this.listByMonth(yearMonth)

    return items.reduce(
      (total, expense) => total + amountForMonth(expense, yearMonth),
      0,
    )
  }
}
