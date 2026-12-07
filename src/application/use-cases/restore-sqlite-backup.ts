import type { AppSessionReloader } from '@/src/application/repositories/app-session-reloader'
import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'

export type RestoreSqliteBackupUseCaseRequest =
  | { source: 'catalog'; backupId: string }
  | { source: 'external'; uri: string }

export class RestoreSqliteBackupUseCase {
  constructor(
    private userBackupsRepository: UserBackupsRepository,
    private backupFileStore: BackupFileStore,
    private appSessionReloader: AppSessionReloader,
  ) {}

  async execute(request: RestoreSqliteBackupUseCaseRequest): Promise<void> {
    if (request.source === 'catalog') {
      await this.restoreFromCatalog(request.backupId)
      await this.appSessionReloader.reload()
      return
    }

    await this.backupFileStore.restoreFromExternalUri(request.uri)
    await this.appSessionReloader.reload()
  }

  private async restoreFromCatalog(backupId: string): Promise<void> {
    const backup = await this.userBackupsRepository.findById(backupId)

    if (!backup) {
      throw new Error('User backup not found.')
    }

    if (backup.type !== 'sqlite') {
      throw new Error('Only SQLite backups can be restored.')
    }

    if (backup.status === 'failed') {
      throw new Error('Cannot restore a failed backup.')
    }

    const exists = await this.backupFileStore.fileExists(backup.relativePath)

    if (!exists) {
      await this.userBackupsRepository.update(backup.id, {
        status: 'missing_file',
      })
      throw new Error('Backup file not found.')
    }

    await this.backupFileStore.restoreFromRelativePath(backup.relativePath)
  }
}
