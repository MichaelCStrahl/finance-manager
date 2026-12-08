import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import { RestoreSqliteBackupUseCase } from '@/src/application/use-cases/restore-sqlite-backup'
import { isLikelyAppCsvBackupFileName } from '@/src/shared/utils/is-likely-app-csv-backup-file-name'
import { isLikelySqliteBackupFileName } from '@/src/shared/utils/is-likely-sqlite-backup-file-name'

export type ImportBackupFromDeviceUseCaseResponse =
  | { outcome: 'cancelled' }
  | { outcome: 'restored_sqlite' }

/**
 * Picks a SQLite backup from the device and restores it.
 * CSV exports are portable spreadsheets only — not restorable here.
 */
export class ImportBackupFromDeviceUseCase {
  constructor(
    private backupFileStore: BackupFileStore,
    private restoreSqliteBackup: RestoreSqliteBackupUseCase,
  ) {}

  async execute(): Promise<ImportBackupFromDeviceUseCaseResponse> {
    const picked = await this.backupFileStore.pickExternalBackupFile()

    if (picked == null) {
      return { outcome: 'cancelled' }
    }

    if (isLikelyAppCsvBackupFileName(picked.fileName)) {
      throw new Error(
        'CSV files cannot be restored. Use a SQLite backup.',
      )
    }

    if (!isLikelySqliteBackupFileName(picked.fileName)) {
      throw new Error('Selected file is not a supported backup.')
    }

    await this.restoreSqliteBackup.execute({
      source: 'external',
      uri: picked.uri,
    })

    return { outcome: 'restored_sqlite' }
  }
}
