import type { DrizzleDb } from '@/src/infra/database/drizzle/client'

import { seedTags } from '@/src/infra/database/drizzle/seeds/tags'
import { seedCategories } from '@/src/infra/database/drizzle/seeds/categories'
import { seedPaymentMethods } from '@/src/infra/database/drizzle/seeds/payment-methods'

/**
 * Popula categories, payment_methods e tags quando as tabelas estão vazias (MVP §10).
 * Idempotente: não recria seeds se já houver registros.
 */
export async function runSeeds(db: DrizzleDb): Promise<void> {
  const now = new Date().toISOString()

  await seedCategories(db, now)
  await seedPaymentMethods(db, now)
  await seedTags(db, now)
}
