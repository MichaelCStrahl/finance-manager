import type { AppVersionReader } from '@/src/application/repositories/app-version-reader'
import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { IdGenerator } from '@/src/application/repositories/id-generator'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'

export type CreateSqliteBackupUseCaseResponse = {
  backup: UserBackup
}

export class CreateSqliteBackupUseCase {
  constructor(
    private userBackupsRepository: UserBackupsRepository,
    private backupFileStore: BackupFileStore,
    private idGenerator: IdGenerator,
    private appVersionReader: AppVersionReader,
  ) {}

  async execute(): Promise<CreateSqliteBackupUseCaseResponse> {
    const backupId = this.idGenerator.generate()
    const createdAt = new Date().toISOString()
    const fileName = `finance-manager-${createdAt.slice(0, 10)}.db`
    const appVersion = this.appVersionReader.read()
    const relativePath = `backups/${backupId}/${fileName}`

    let written

    try {
      written = await this.backupFileStore.writeSqliteBackup({
        backupId,
        fileName,
      })
    } catch (error) {
      await this.userBackupsRepository.create({
        id: backupId,
        type: 'sqlite',
        createdAt,
        fileName,
        relativePath,
        sizeBytes: 0,
        appVersion,
        status: 'failed',
      })
      throw error
    }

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

    return { backup }
  }
}
