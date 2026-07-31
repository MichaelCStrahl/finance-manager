import type { InferSelectModel } from 'drizzle-orm'

import { expenseTags } from '@/src/infra/database/drizzle/schema/expense-tags'

export type ExpenseTagRow = InferSelectModel<typeof expenseTags>

export class ExpenseTagMapper {
  static toDomain(row: ExpenseTagRow): ExpenseTag {
    return {
      expenseId: row.expenseId,
      tagId: row.tagId,
    }
  }
}
