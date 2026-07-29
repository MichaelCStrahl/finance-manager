import { migrate } from 'drizzle-orm/expo-sqlite/migrator'

import migrations from '@/src/infra/database/drizzle/migrations/migrations'
import { createDb, type DrizzleDb } from '@/src/infra/database/drizzle/client'

import { runSeeds } from '@/src/infra/database/drizzle/seeds'

/**
 * Boot do banco (MVP §10):
 * 1. Abrir SQLite + client Drizzle
 * 2. Aplicar migrations pendentes
 * 3. Rodar seeds se tabelas vazias
 */
export async function bootstrapDatabase(): Promise<DrizzleDb> {
  const db = createDb()

  await migrate(db, migrations)
  await runSeeds(db)

  return db
}
