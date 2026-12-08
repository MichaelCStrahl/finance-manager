import * as DocumentPicker from 'expo-document-picker'
import { Directory, File, Paths } from 'expo-file-system'
import * as Sharing from 'expo-sharing'
import {
  backupDatabaseSync,
  defaultDatabaseDirectory,
  deleteDatabaseSync,
  openDatabaseSync,
  type SQLiteDatabase,
} from 'expo-sqlite'

import type {
  BackupFileStore,
  PickedBackupFile,
  WriteCsvBackupParams,
  WriteSqliteBackupParams,
  WrittenBackupFile,
} from '@/src/application/repositories/backup-file-store'
import {
  DATABASE_NAME,
  type DrizzleDb,
} from '@/src/infra/database/drizzle/client'

const PRE_RESTORE_DATABASE_NAME = 'finance-manager.pre-restore.db'

function resolveRelativeFile(relativePath: string): File {
  const segments = relativePath
    .split('/')
    .filter((segment) => segment.length > 0)

  return new File(Paths.document, ...segments)
}

function ensureBackupDirectory(backupId: string): Directory {
  const directory = new Directory(Paths.document, 'backups', backupId)

  // Nested path (backups/<id>) requires intermediates — create() alone throws
  // when the parent `backups/` folder does not exist yet.
  directory.create({ intermediates: true, idempotent: true })

  return directory
}

function tryDeleteDatabase(name: string): void {
  try {
    deleteDatabaseSync(name)
  } catch {
    // Database may not exist yet.
  }
}

function copyDatabaseSync(
  source: SQLiteDatabase,
  destination: SQLiteDatabase,
): void {
  backupDatabaseSync({
    sourceDatabase: source,
    destDatabase: destination,
  })
}

function toRestoreFailedError(error: unknown): Error {
  if (error instanceof Error && error.message === 'Backup file not found.') {
    return error
  }

  if (
    error instanceof Error &&
    error.message === 'Could not create restore safety copy.'
  ) {
    return error
  }

  if (
    error instanceof Error &&
    error.message === 'Restore failed and safety copy is missing.'
  ) {
    return error
  }

  if (
    error instanceof Error &&
    error.message === 'SQLite directory is not available on this platform.'
  ) {
    return error
  }

  return new Error('Restore failed.', { cause: error })
}

/**
 * User backup files under document/backups + share/restore via Expo APIs.
 */
export class ExpoBackupFileStore implements BackupFileStore {
  private safetyCopyReady = false

  constructor(private db: DrizzleDb) {}

  async writeCsvBackup(
    params: WriteCsvBackupParams,
  ): Promise<WrittenBackupFile> {
    const directory = ensureBackupDirectory(params.backupId)
    const file = new File(directory, params.fileName)

    file.create({ intermediates: true, overwrite: true })
    await file.write(params.csvContent)

    return {
      relativePath: `backups/${params.backupId}/${params.fileName}`,
      sizeBytes: file.size ?? params.csvContent.length,
    }
  }

  async writeSqliteBackup(
    params: WriteSqliteBackupParams,
  ): Promise<WrittenBackupFile> {
    const directory = ensureBackupDirectory(params.backupId)
    const existing = new File(directory, params.fileName)

    if (existing.exists) {
      existing.delete()
    }

    const source = this.db.$client

    source.execSync('PRAGMA wal_checkpoint(FULL)')

    const destination = openDatabaseSync(
      params.fileName,
      undefined,
      directory.uri,
    )

    try {
      copyDatabaseSync(source, destination)
    } finally {
      destination.closeSync()
    }

    const file = new File(directory, params.fileName)

    return {
      relativePath: `backups/${params.backupId}/${params.fileName}`,
      sizeBytes: file.size ?? 0,
    }
  }

  async shareFile(relativePath: string, mimeType: string): Promise<void> {
    const canShare = await Sharing.isAvailableAsync()

    if (!canShare) {
      throw new Error('Sharing is not available on this device.')
    }

    const file = resolveRelativeFile(relativePath)

    if (!file.exists) {
      throw new Error('Backup file not found.')
    }

    await Sharing.shareAsync(file.uri, {
      mimeType,
      dialogTitle: file.name,
    })
  }

  async deleteBackupDirectory(backupId: string): Promise<void> {
    const directory = new Directory(Paths.document, 'backups', backupId)

    if (!directory.exists) {
      return
    }

    directory.delete()
  }

  async fileExists(relativePath: string): Promise<boolean> {
    const file = resolveRelativeFile(relativePath)

    return file.exists
  }

  async restoreFromRelativePath(relativePath: string): Promise<void> {
    const segments = relativePath
      .split('/')
      .filter((segment) => segment.length > 0)

    if (segments.length < 3 || segments[0] !== 'backups') {
      throw new Error('Backup file not found.')
    }

    const backupId = segments[1]
    const fileName = segments[2]
    const directory = new Directory(Paths.document, 'backups', backupId)
    const backupFile = new File(directory, fileName)

    if (!backupFile.exists) {
      throw new Error('Backup file not found.')
    }

    // Prefer SQLite backup API over File.copy — more reliable for .db files.
    await this.replaceLiveDatabaseFromNamedSqlite(fileName, directory.uri)
  }

  async restoreFromExternalUri(uri: string): Promise<void> {
    const externalFile = new File(uri)

    // DocumentPicker cache URIs need a local SQLite-accessible copy first.
    await this.replaceLiveDatabaseFromExternalFile(externalFile)
  }

  async pickExternalBackupFile(): Promise<PickedBackupFile | null> {
    // Android rarely assigns useful MIME types for .db / .csv from Downloads.
    // Open any type and let use cases validate the file name / content.
    const result = await DocumentPicker.getDocumentAsync({
      type: '*/*',
      copyToCacheDirectory: true,
      multiple: false,
    })

    if (result.canceled) {
      return null
    }

    const asset = result.assets[0]

    if (asset == null) {
      return null
    }

    return {
      uri: asset.uri,
      fileName: asset.name,
    }
  }

  private async replaceLiveDatabaseFromNamedSqlite(
    fileName: string,
    directoryUri: string,
  ): Promise<void> {
    await this.withLiveDatabaseReplace(() => {
      const source = openDatabaseSync(fileName, undefined, directoryUri)
      const destination = openDatabaseSync(DATABASE_NAME)

      try {
        copyDatabaseSync(source, destination)
      } finally {
        source.closeSync()
        destination.closeSync()
      }
    })
  }

  private async replaceLiveDatabaseFromExternalFile(
    backupFile: File,
  ): Promise<void> {
    await this.withLiveDatabaseReplace(async () => {
      const stagingDirectory = new Directory(Paths.cache, 'restore-staging')

      if (stagingDirectory.exists) {
        stagingDirectory.delete()
      }

      stagingDirectory.create({ intermediates: true, idempotent: true })

      const stagingFile = new File(stagingDirectory, DATABASE_NAME)

      try {
        await backupFile.copy(stagingFile, { overwrite: true })
      } catch (error) {
        throw toRestoreFailedError(error)
      }

      const source = openDatabaseSync(
        DATABASE_NAME,
        undefined,
        stagingDirectory.uri,
      )
      const destination = openDatabaseSync(DATABASE_NAME)

      try {
        copyDatabaseSync(source, destination)
      } finally {
        source.closeSync()
        destination.closeSync()
      }

      if (stagingDirectory.exists) {
        stagingDirectory.delete()
      }
    })
  }

  private async withLiveDatabaseReplace(
    replace: () => void | Promise<void>,
  ): Promise<void> {
    if (defaultDatabaseDirectory == null) {
      throw new Error('SQLite directory is not available on this platform.')
    }

    const liveClient = this.db.$client

    try {
      liveClient.execSync('PRAGMA wal_checkpoint(FULL)')
    } catch {
      // Best effort before close.
    }

    // Safety copy must succeed before we close/delete the live DB.
    this.createSafetyCopyFromLiveClient(liveClient)

    liveClient.closeSync()

    try {
      tryDeleteDatabase(DATABASE_NAME)
      await replace()
    } catch (restoreError) {
      this.restoreSafetyCopy()
      throw toRestoreFailedError(restoreError)
    }
  }

  private createSafetyCopyFromLiveClient(liveClient: SQLiteDatabase): void {
    this.safetyCopyReady = false

    try {
      tryDeleteDatabase(PRE_RESTORE_DATABASE_NAME)

      const destination = openDatabaseSync(PRE_RESTORE_DATABASE_NAME)

      try {
        copyDatabaseSync(liveClient, destination)
      } finally {
        destination.closeSync()
      }

      this.safetyCopyReady = true
    } catch (error) {
      this.safetyCopyReady = false
      throw new Error('Could not create restore safety copy.', { cause: error })
    }
  }

  private restoreSafetyCopy(): void {
    if (!this.safetyCopyReady) {
      throw new Error('Restore failed and safety copy is missing.')
    }

    try {
      tryDeleteDatabase(DATABASE_NAME)

      const source = openDatabaseSync(PRE_RESTORE_DATABASE_NAME)
      const destination = openDatabaseSync(DATABASE_NAME)

      try {
        copyDatabaseSync(source, destination)
      } finally {
        source.closeSync()
        destination.closeSync()
      }
    } catch (error) {
      throw new Error('Restore failed and safety copy is missing.', {
        cause: error,
      })
    }
  }
}
