import type {
  BackupFileStore,
  PickedBackupFile,
  WriteCsvBackupParams,
  WriteSqliteBackupParams,
  WrittenBackupFile,
} from '@/src/application/repositories/backup-file-store'

type StoredFile = {
  content: string
  sizeBytes: number
}

/**
 * In-memory double for BackupFileStore (unit tests).
 */
export class InMemoryBackupFileStore implements BackupFileStore {
  public files = new Map<string, StoredFile>()
  public sharedPaths: string[] = []
  public restoredRelativePaths: string[] = []
  public restoredExternalUris: string[] = []
  public deletedBackupIds: string[] = []
  public textByUri = new Map<string, string>()
  public nextPickedFile: PickedBackupFile | null = null
  public failRestore = false

  async writeCsvBackup(
    params: WriteCsvBackupParams,
  ): Promise<WrittenBackupFile> {
    const relativePath = `backups/${params.backupId}/${params.fileName}`
    const sizeBytes = params.csvContent.length

    this.files.set(relativePath, {
      content: params.csvContent,
      sizeBytes,
    })

    return { relativePath, sizeBytes }
  }

  async writeSqliteBackup(
    params: WriteSqliteBackupParams,
  ): Promise<WrittenBackupFile> {
    const relativePath = `backups/${params.backupId}/${params.fileName}`
    const sizeBytes = 128

    this.files.set(relativePath, {
      content: 'sqlite-binary-placeholder',
      sizeBytes,
    })

    return { relativePath, sizeBytes }
  }

  async shareFile(relativePath: string, _mimeType: string): Promise<void> {
    if (!this.files.has(relativePath)) {
      throw new Error('Backup file not found.')
    }

    this.sharedPaths.push(relativePath)
  }

  async deleteBackupDirectory(backupId: string): Promise<void> {
    this.deletedBackupIds.push(backupId)

    for (const path of [...this.files.keys()]) {
      if (path.startsWith(`backups/${backupId}/`)) {
        this.files.delete(path)
      }
    }
  }

  async fileExists(relativePath: string): Promise<boolean> {
    return this.files.has(relativePath)
  }

  async restoreFromRelativePath(relativePath: string): Promise<void> {
    if (this.failRestore) {
      throw new Error('Restore failed.')
    }

    if (!this.files.has(relativePath)) {
      throw new Error('Backup file not found.')
    }

    this.restoredRelativePaths.push(relativePath)
  }

  async restoreFromExternalUri(uri: string): Promise<void> {
    if (this.failRestore) {
      throw new Error('Restore failed.')
    }

    this.restoredExternalUris.push(uri)
  }

  async pickExternalBackupFile(): Promise<PickedBackupFile | null> {
    return this.nextPickedFile
  }

  async readTextFile(uri: string): Promise<string> {
    const content = this.textByUri.get(uri)

    if (content == null) {
      throw new Error('Backup file not found.')
    }

    return content
  }
}
