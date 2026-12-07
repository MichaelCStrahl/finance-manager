import { randomUUID } from 'expo-crypto'

import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'
import { getAppVersion } from '@/src/shared/utils/get-app-version'

export type CreateSqliteBackupUseCaseResponse = {
  backup: UserBackup
}

export class CreateSqliteBackupUseCase {
  constructor(
    private userBackupsRepository: UserBackupsRepository,
    private backupFileStore: BackupFileStore,
  ) {}

  async execute(): Promise<CreateSqliteBackupUseCaseResponse> {
    const backupId = randomUUID()
    const createdAt = new Date().toISOString()
    const fileName = `finance-manager-${createdAt.slice(0, 10)}.db`
    const appVersion = getAppVersion()
    // TODO: drop catalogCreated flag — record failed status only when write fails,
    // without a boolean tracking whether the ready row was already created.
    let catalogCreated = false

    try {
      const written = await this.backupFileStore.writeSqliteBackup({
        backupId,
        fileName,
      })

      const backup = await this.userBackupsRepository.create({
        id: backupId,
        type: 'sqlite',
        createdAt,
        fileName,
        relativePath: written.relativePath,
        sizeBytes: written.sizeBytes,
        appVersion,
        status: 'ready',
      })
      catalogCreated = true

      return { backup }
    } catch (error) {
      if (!catalogCreated) {
        await this.userBackupsRepository.create({
          id: backupId,
          type: 'sqlite',
          createdAt,
          fileName,
          relativePath: `backups/${backupId}/${fileName}`,
          sizeBytes: 0,
          appVersion,
          status: 'failed',
        })
      }

      throw error
    }
  }
}
