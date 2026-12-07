import type { AppDataReplaceStore } from '@/src/application/repositories/app-data-replace-store'
import type { CompleteExportCsvInput } from '@/src/shared/utils/build-complete-export-csv'

/**
 * In-memory double for AppDataReplaceStore (unit tests).
 */
export class InMemoryAppDataReplaceStore implements AppDataReplaceStore {
  public lastReplaced: CompleteExportCsvInput | null = null
  public failReplace = false

  async replaceFromExport(data: CompleteExportCsvInput): Promise<void> {
    if (this.failReplace) {
      throw new Error('Replace failed.')
    }

    this.lastReplaced = data
  }
}
