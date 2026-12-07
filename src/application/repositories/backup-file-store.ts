export type WriteCsvBackupParams = {
  backupId: string
  fileName: string
  csvContent: string
}

export type WriteSqliteBackupParams = {
  backupId: string
  fileName: string
}

export type WrittenBackupFile = {
  relativePath: string
  sizeBytes: number
}

export type PickedBackupFile = {
  uri: string
  fileName: string
}

/**
 * Port for user-facing backup files (document/backups) and share/restore.
 * Implemented in infra — never called from presentation Views.
 */
export interface BackupFileStore {
  writeCsvBackup(params: WriteCsvBackupParams): Promise<WrittenBackupFile>
  writeSqliteBackup(params: WriteSqliteBackupParams): Promise<WrittenBackupFile>
  shareFile(relativePath: string, mimeType: string): Promise<void>
  deleteBackupDirectory(backupId: string): Promise<void>
  fileExists(relativePath: string): Promise<boolean>
  restoreFromRelativePath(relativePath: string): Promise<void>
  restoreFromExternalUri(uri: string): Promise<void>
  pickExternalBackupFile(): Promise<PickedBackupFile | null>
  readTextFile(uri: string): Promise<string>
}
