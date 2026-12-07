import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'

export type ShareUserBackupUseCaseRequest = {
  backupId: string
}

export class ShareUserBackupUseCase {
  constructor(
    private userBackupsRepository: UserBackupsRepository,
    private backupFileStore: BackupFileStore,
  ) {}

  async execute({ backupId }: ShareUserBackupUseCaseRequest): Promise<void> {
    const backup = await this.userBackupsRepository.findById(backupId)

    if (!backup) {
      throw new Error('User backup not found.')
    }

    if (backup.status === 'failed') {
      throw new Error('Cannot share a failed backup.')
    }

    const exists = await this.backupFileStore.fileExists(backup.relativePath)

    if (!exists) {
      await this.userBackupsRepository.update(backup.id, {
        status: 'missing_file',
      })
      throw new Error('Backup file not found.')
    }

    // octet-stream is more reliable than application/x-sqlite3 on Android share.
    const mimeType =
      backup.type === 'csv' ? 'text/csv' : 'application/octet-stream'

    await this.backupFileStore.shareFile(backup.relativePath, mimeType)
  }
}
