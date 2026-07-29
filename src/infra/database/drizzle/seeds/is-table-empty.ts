import { count } from 'drizzle-orm'

import type { DrizzleDb } from '@/src/infra/database/drizzle/client'

import { tags } from '@/src/infra/database/drizzle/schema/tags'
import { categories } from '@/src/infra/database/drizzle/schema/categories'
import { paymentMethods } from '@/src/infra/database/drizzle/schema/payment-methods'

export async function isTableEmpty(
  db: DrizzleDb,
  table: typeof categories | typeof paymentMethods | typeof tags,
): Promise<boolean> {
  const [row] = await db.select({ total: count() }).from(table)

  return (row?.total ?? 0) === 0
}
