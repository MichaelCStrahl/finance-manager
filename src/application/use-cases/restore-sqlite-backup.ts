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
      const relativePath = await this.resolveCatalogRelativePath(
        request.backupId,
      )

      await this.restoreAndReload(() =>
        this.backupFileStore.restoreFromRelativePath(relativePath),
      )
      return
    }

    await this.restoreAndReload(() =>
      this.backupFileStore.restoreFromExternalUri(request.uri),
    )
  }

  /**
   * Replace always closes the live SQLite handle. Reload reconnects DI even
   * when replace fails after that close (safety copy may have been restored).
   */
  private async restoreAndReload(
    restore: () => Promise<void>,
  ): Promise<void> {
    try {
      await restore()
      await this.appSessionReloader.reload()
    } catch (error) {
      try {
        await this.appSessionReloader.reload()
      } catch {
        // Prefer the original restore error for the caller.
      }

      throw error
    }
  }

  private async resolveCatalogRelativePath(backupId: string): Promise<string> {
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

    return backup.relativePath
  }
}
