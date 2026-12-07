import type { InferSelectModel } from 'drizzle-orm'

import { userBackups } from '@/src/infra/database/drizzle/schema/user-backups'

export type UserBackupRow = InferSelectModel<typeof userBackups>

export class UserBackupMapper {
  static toDomain(row: UserBackupRow): UserBackup {
    return {
      id: row.id,
      type: row.type,
      createdAt: row.createdAt,
      fileName: row.fileName,
      relativePath: row.relativePath,
      sizeBytes: row.sizeBytes,
      appVersion: row.appVersion,
      status: row.status,
    }
  }
}
