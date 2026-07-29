import { primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core'

import { tags } from '@/src/infra/database/drizzle/schema/tags'
import { expenses } from '@/src/infra/database/drizzle/schema/expenses'

export const expenseTags = sqliteTable(
  'expense_tags',
  {
    expenseId: text('expenseId')
      .notNull()
      .references(() => expenses.id, { onDelete: 'cascade' }),
    tagId: text('tagId')
      .notNull()
      .references(() => tags.id),
  },
  (table) => [primaryKey({ columns: [table.expenseId, table.tagId] })],
)
