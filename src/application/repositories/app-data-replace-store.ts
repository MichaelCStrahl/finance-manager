import type { CompleteExportCsvInput } from '@/src/shared/utils/build-complete-export-csv'

/**
 * Replaces financial lookup + transaction tables with a parsed app CSV export.
 * Does not touch user_backups. Implemented in infra.
 */
export interface AppDataReplaceStore {
  replaceFromExport(data: CompleteExportCsvInput): Promise<void>
}
