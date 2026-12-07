import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'

export type DeleteUserBackupUseCaseRequest = {
  backupId: string
}

export class DeleteUserBackupUseCase {
  constructor(
    private userBackupsRepository: UserBackupsRepository,
    private backupFileStore: BackupFileStore,
  ) {}

  async execute({ backupId }: DeleteUserBackupUseCaseRequest): Promise<void> {
    const backup = await this.userBackupsRepository.findById(backupId)

    if (!backup) {
      throw new Error('User backup not found.')
    }

    await this.backupFileStore.deleteBackupDirectory(backup.id)
    await this.userBackupsRepository.delete(backup.id)
  }
}
