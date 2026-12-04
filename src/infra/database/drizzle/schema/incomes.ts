import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const incomes = sqliteTable('incomes', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  amountCents: integer('amountCents').notNull(),
  occurredOn: text('occurredOn').notNull(),
  recurrenceType: text('recurrenceType', {
    enum: ['once', 'fixed', 'indefinite'],
  }).notNull(),
  recurrenceMonths: integer('recurrenceMonths'),
  comment: text('comment'),
  /** JSON map YYYY-MM → amountCents for fixed installment exceptions. */
  occurrenceAmountOverrides: text('occurrenceAmountOverrides'),
  createdAt: text('createdAt').notNull(),
  updatedAt: text('updatedAt').notNull(),
})
