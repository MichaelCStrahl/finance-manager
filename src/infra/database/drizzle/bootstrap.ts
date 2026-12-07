import { migrate } from 'drizzle-orm/expo-sqlite/migrator'

import migrations from '@/src/infra/database/drizzle/migrations/migrations'
import { backupSqliteDatabase } from '@/src/infra/database/drizzle/backup-sqlite-database'
import { createDb, type DrizzleDb } from '@/src/infra/database/drizzle/client'
import { migrateFixedTotalToBaseParcel } from '@/src/infra/database/drizzle/data-migrations/migrate-fixed-total-to-base-parcel'

import { runSeeds } from '@/src/infra/database/drizzle/seeds'

/**
 * Boot do banco (MVP §10 / 1.1):
 * 1. Backup opcional do SQLite (.bak) — falha de backup não bloqueia o boot
 * 2. Abrir SQLite + client Drizzle
 * 3. Aplicar migrations pendentes (falha → erro de boot, sem auto-wipe)
 * 4. Data migrations idempotentes
 * 5. Rodar seeds se tabelas vazias
 */
export async function bootstrapDatabase(): Promise<DrizzleDb> {
  try {
    backupSqliteDatabase()
  } catch (backupError) {
    console.warn('[bootstrap] SQLite backup skipped:', backupError)
  }

  const db = createDb()

  await migrate(db, migrations)
  await migrateFixedTotalToBaseParcel(db)
  await runSeeds(db)

  return db
}
