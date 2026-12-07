import {
  backupDatabaseSync,
  defaultDatabaseDirectory,
  deleteDatabaseSync,
  openDatabaseSync,
} from 'expo-sqlite'

import { DATABASE_NAME } from '@/src/infra/database/drizzle/client'

/**
 * Derives the sibling backup file name for a SQLite database.
 * Example: finance-manager.db → finance-manager.bak.db
 */
export function getDatabaseBackupName(databaseName: string): string {
  if (databaseName.endsWith('.db')) {
    return `${databaseName.slice(0, -3)}.bak.db`
  }

  return `${databaseName}.bak`
}

/**
 * Copies the live SQLite file to a .bak database before schema migrations.
 * No-ops on platforms without a default database directory (e.g. web).
 * Safe to call when the source DB does not exist yet (first install).
 */
export function backupSqliteDatabase(
  databaseName: string = DATABASE_NAME,
): void {
  if (defaultDatabaseDirectory == null) {
    return
  }

  const backupName = getDatabaseBackupName(databaseName)
  const source = openDatabaseSync(databaseName)

  try {
    try {
      deleteDatabaseSync(backupName)
    } catch {
      // No previous backup file — continue.
    }

    const destination = openDatabaseSync(backupName)

    try {
      backupDatabaseSync({
        sourceDatabase: source,
        destDatabase: destination,
      })
    } finally {
      destination.closeSync()
    }
  } finally {
    source.closeSync()
  }
}
