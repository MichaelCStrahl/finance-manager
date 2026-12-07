import { and, eq, or } from 'drizzle-orm'

import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { expenseTags } from '@/src/infra/database/drizzle/schema/expense-tags'
import { ExpenseTagMapper } from '@/src/infra/database/drizzle/mappers/expense-tag-mapper'
import { ExpensesTagsRepository } from '@/src/application/repositories/expenses-tags-repository'

export class DrizzleExpensesTagsRepository implements ExpensesTagsRepository {
  constructor(private db: DrizzleDb) { }

  async findManyByExpenseId(expenseId: string): Promise<ExpenseTag[]> {
    const rows = await this.db
      .select()
      .from(expenseTags)
      .where(eq(expenseTags.expenseId, expenseId))

    return rows.map(ExpenseTagMapper.toDomain)
  }

  async findManyByTagId(tagId: string): Promise<ExpenseTag[]> {
    const rows = await this.db
      .select()
      .from(expenseTags)
      .where(eq(expenseTags.tagId, tagId))

    return rows.map(ExpenseTagMapper.toDomain)
  }

  async listAll(): Promise<ExpenseTag[]> {
    const rows = await this.db.select().from(expenseTags)

    return rows.map(ExpenseTagMapper.toDomain)
  }

  async createMany(items: CreateExpenseTagData[]): Promise<void> {
    if (items.length === 0) {
      return
    }

    await this.db.insert(expenseTags).values(items)
  }

  async deleteMany(items: ExpenseTag[]): Promise<void> {
    if (items.length === 0) {
      return
    }

    await this.db.delete(expenseTags).where(
      or(
        ...items.map((item) =>
          and(
            eq(expenseTags.expenseId, item.expenseId),
            eq(expenseTags.tagId, item.tagId),
          ),
        ),
      ),
    )
  }

  async deleteManyByExpenseId(expenseId: string): Promise<void> {
    await this.db
      .delete(expenseTags)
      .where(eq(expenseTags.expenseId, expenseId))
  }
}
