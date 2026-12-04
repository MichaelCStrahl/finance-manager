import { migrate } from 'drizzle-orm/expo-sqlite/migrator'

import migrations from '@/src/infra/database/drizzle/migrations/migrations'
import { createDb, type DrizzleDb } from '@/src/infra/database/drizzle/client'
import { migrateFixedTotalToBaseParcel } from '@/src/infra/database/drizzle/data-migrations/migrate-fixed-total-to-base-parcel'

import { runSeeds } from '@/src/infra/database/drizzle/seeds'

/**
 * Boot do banco (MVP §10):
 * 1. Abrir SQLite + client Drizzle
 * 2. Aplicar migrations pendentes
 * 3. Data migrations idempotentes
 * 4. Rodar seeds se tabelas vazias
 */
export async function bootstrapDatabase(): Promise<DrizzleDb> {
  const db = createDb()

  await migrate(db, migrations)
  await migrateFixedTotalToBaseParcel(db)
  await runSeeds(db)

  return db
}
