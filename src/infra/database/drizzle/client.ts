import { openDatabaseSync } from 'expo-sqlite'
import { drizzle } from 'drizzle-orm/expo-sqlite'

export const DATABASE_NAME = 'finance-manager.db'

/**
 * Client Drizzle sobre Expo SQLite.
 *
 * Equivalente ao `PrismaService` do nest-clean: ponto único de acesso
 * à persistência. ViewModels / Views não devem usar este client —
 * apenas repositórios em `infra` implementam os contratos de `application`.
 *
 * Tabelas tipadas ficam em `./schema` e são importadas pelos repositórios.
 * No Drizzle 1.x (sqlite/expo) o client não recebe `schema` no config.
 */
export function createDb() {
  const sqlite = openDatabaseSync(DATABASE_NAME)
  sqlite.execSync('PRAGMA foreign_keys = ON')

  return drizzle(sqlite)
}

export type DrizzleDb = ReturnType<typeof createDb>
