import { desc, eq } from 'drizzle-orm'
import { randomUUID } from 'expo-crypto'

import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { userBackups } from '@/src/infra/database/drizzle/schema/user-backups'
import { UserBackupMapper } from '@/src/infra/database/drizzle/mappers/user-backup-mapper'
import { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'

export class DrizzleUserBackupsRepository implements UserBackupsRepository {
  constructor(private db: DrizzleDb) {}

  async create(data: CreateUserBackupData): Promise<UserBackup> {
    const [row] = await this.db
      .insert(userBackups)
      .values({
        id: data.id ?? randomUUID(),
        type: data.type,
        createdAt: data.createdAt ?? new Date().toISOString(),
        fileName: data.fileName,
        relativePath: data.relativePath,
        sizeBytes: data.sizeBytes,
        appVersion: data.appVersion,
        status: data.status,
      })
      .returning()

    return UserBackupMapper.toDomain(row)
  }

  async update(id: string, data: UpdateUserBackupData): Promise<UserBackup> {
    const current = await this.findById(id)

    if (!current) {
      throw new Error('User backup not found.')
    }

    const [row] = await this.db
      .update(userBackups)
      .set({
        status: data.status !== undefined ? data.status : current.status,
        sizeBytes:
          data.sizeBytes !== undefined ? data.sizeBytes : current.sizeBytes,
        fileName:
          data.fileName !== undefined ? data.fileName : current.fileName,
        relativePath:
          data.relativePath !== undefined
            ? data.relativePath
            : current.relativePath,
      })
      .where(eq(userBackups.id, id))
      .returning()

    return UserBackupMapper.toDomain(row)
  }

  async findById(id: string): Promise<UserBackup | null> {
    const [row] = await this.db
      .select()
      .from(userBackups)
      .where(eq(userBackups.id, id))
      .limit(1)

    if (!row) {
      return null
    }

    return UserBackupMapper.toDomain(row)
  }

  async listNewestFirst(): Promise<UserBackup[]> {
    const rows = await this.db
      .select()
      .from(userBackups)
      .orderBy(desc(userBackups.createdAt))

    return rows.map(UserBackupMapper.toDomain)
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.db
      .delete(userBackups)
      .where(eq(userBackups.id, id))
      .returning({ id: userBackups.id })

    if (deleted.length === 0) {
      throw new Error('User backup not found.')
    }
  }
}
