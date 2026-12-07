import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'

export type ListUserBackupsUseCaseResponse = {
  backups: UserBackup[]
}

export class ListUserBackupsUseCase {
  constructor(
    private userBackupsRepository: UserBackupsRepository,
    private backupFileStore: BackupFileStore,
  ) {}

  async execute(): Promise<ListUserBackupsUseCaseResponse> {
    const backups = await this.userBackupsRepository.listNewestFirst()
    const reconciled: UserBackup[] = []

    for (const backup of backups) {
      if (backup.status !== 'ready') {
        reconciled.push(backup)
        continue
      }

      const exists = await this.backupFileStore.fileExists(backup.relativePath)

      if (exists) {
        reconciled.push(backup)
        continue
      }

      const updated = await this.userBackupsRepository.update(backup.id, {
        status: 'missing_file',
      })

      reconciled.push(updated)
    }

    return { backups: reconciled }
  }
}
