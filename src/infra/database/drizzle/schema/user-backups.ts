import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const userBackups = sqliteTable('user_backups', {
  id: text('id').primaryKey(),
  type: text('type', { enum: ['csv', 'sqlite'] }).notNull(),
  createdAt: text('createdAt').notNull(),
  fileName: text('fileName').notNull(),
  relativePath: text('relativePath').notNull(),
  sizeBytes: integer('sizeBytes').notNull(),
  appVersion: text('appVersion').notNull(),
  status: text('status', {
    enum: ['ready', 'missing_file', 'failed'],
  }).notNull(),
})
