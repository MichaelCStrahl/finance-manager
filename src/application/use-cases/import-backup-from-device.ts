import type { AppDataReplaceStore } from '@/src/application/repositories/app-data-replace-store'
import type { AppSessionReloader } from '@/src/application/repositories/app-session-reloader'
import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import { RestoreSqliteBackupUseCase } from '@/src/application/use-cases/restore-sqlite-backup'
import { isLikelyAppCsvBackupFileName } from '@/src/shared/utils/is-likely-app-csv-backup-file-name'
import { isLikelySqliteBackupFileName } from '@/src/shared/utils/is-likely-sqlite-backup-file-name'
import { parseCompleteExportCsv } from '@/src/shared/utils/parse-complete-export-csv'

export type ImportBackupFromDeviceUseCaseResponse =
  | { outcome: 'cancelled' }
  | { outcome: 'restored_sqlite' }
  | { outcome: 'imported_csv' }

/**
 * Picks a file from the device and restores SQLite or imports the app CSV.
 * Invalid files fail before mutating data (CSV parse) or leave safety copy to the file store (SQLite).
 */
export class ImportBackupFromDeviceUseCase {
  constructor(
    private backupFileStore: BackupFileStore,
    private restoreSqliteBackup: RestoreSqliteBackupUseCase,
    private appDataReplaceStore: AppDataReplaceStore,
    private appSessionReloader: AppSessionReloader,
  ) {}

  async execute(): Promise<ImportBackupFromDeviceUseCaseResponse> {
    const picked = await this.backupFileStore.pickExternalBackupFile()

    if (picked == null) {
      return { outcome: 'cancelled' }
    }

    // CSV first: export names include "finance-manager" and must not hit sqlite heuristics.
    if (isLikelyAppCsvBackupFileName(picked.fileName)) {
      const csvText = await this.backupFileStore.readTextFile(picked.uri)
      const parsed = parseCompleteExportCsv(csvText)

      await this.appDataReplaceStore.replaceFromExport(parsed)
      await this.appSessionReloader.reload()

      return { outcome: 'imported_csv' }
    }

    if (isLikelySqliteBackupFileName(picked.fileName)) {
      await this.restoreSqliteBackup.execute({
        source: 'external',
        uri: picked.uri,
      })

      return { outcome: 'restored_sqlite' }
    }

    throw new Error('Selected file is not a supported backup.')
  }
}
