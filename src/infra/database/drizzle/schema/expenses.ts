import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

import { categories } from '@/src/infra/database/drizzle/schema/categories'
import { paymentMethods } from '@/src/infra/database/drizzle/schema/payment-methods'

export const expenses = sqliteTable('expenses', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  amountCents: integer('amountCents').notNull(),
  occurredOn: text('occurredOn').notNull(),
  recurrenceType: text('recurrenceType', {
    enum: ['once', 'fixed', 'indefinite'],
  }).notNull(),
  recurrenceMonths: integer('recurrenceMonths'),
  categoryId: text('categoryId')
    .notNull()
    .references(() => categories.id),
  paymentMethodId: text('paymentMethodId')
    .notNull()
    .references(() => paymentMethods.id),
  comment: text('comment'),
  /** JSON map YYYY-MM → amountCents for fixed installment exceptions. */
  occurrenceAmountOverrides: text('occurrenceAmountOverrides'),
  createdAt: text('createdAt').notNull(),
  updatedAt: text('updatedAt').notNull(),
})
