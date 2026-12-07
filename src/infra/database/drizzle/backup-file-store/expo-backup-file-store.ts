import * as DocumentPicker from 'expo-document-picker'
import { Directory, File, Paths } from 'expo-file-system'
import * as Sharing from 'expo-sharing'
import {
  backupDatabaseSync,
  defaultDatabaseDirectory,
  deleteDatabaseSync,
  openDatabaseSync,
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

/**
 * User backup files under document/backups + share/restore via Expo APIs.
 */
export class ExpoBackupFileStore implements BackupFileStore {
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
      backupDatabaseSync({
        sourceDatabase: source,
        destDatabase: destination,
      })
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
    const backupFile = resolveRelativeFile(relativePath)

    if (!backupFile.exists) {
      throw new Error('Backup file not found.')
    }

    await this.replaceLiveDatabaseFromFile(backupFile)
  }

  async restoreFromExternalUri(uri: string): Promise<void> {
    const externalFile = new File(uri)

    // DocumentPicker cache URIs are readable after copyToCacheDirectory;
    // avoid a strict exists() gate that fails on some Android URI shapes.
    await this.replaceLiveDatabaseFromFile(externalFile)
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

  async readTextFile(uri: string): Promise<string> {
    const file = new File(uri)

    return file.text()
  }

  private async replaceLiveDatabaseFromFile(backupFile: File): Promise<void> {
    if (defaultDatabaseDirectory == null) {
      throw new Error('SQLite directory is not available on this platform.')
    }

    const liveClient = this.db.$client

    try {
      liveClient.execSync('PRAGMA wal_checkpoint(FULL)')
    } catch {
      // Best effort before close.
    }

    liveClient.closeSync()

    this.createSafetyCopyOfLiveDatabase()

    try {
      // TODO: extract tryDeleteDatabase(name) to remove nested try/catch noise
      // in replace / safety-copy / restore-safety paths.
      try {
        deleteDatabaseSync(DATABASE_NAME)
      } catch {
        // Live DB may already be gone.
      }

      const stagingDirectory = new Directory(Paths.cache, 'restore-staging')

      if (stagingDirectory.exists) {
        stagingDirectory.delete()
      }

      stagingDirectory.create({ intermediates: true, idempotent: true })

      const stagingFile = new File(stagingDirectory, DATABASE_NAME)

      // copy is async; without await the rejection becomes an uncaught promise.
      // overwrite covers leftover staging files from a previous attempt.
      await backupFile.copy(stagingFile, { overwrite: true })

      const source = openDatabaseSync(
        DATABASE_NAME,
        undefined,
        stagingDirectory.uri,
      )
      const destination = openDatabaseSync(DATABASE_NAME)

      try {
        backupDatabaseSync({
          sourceDatabase: source,
          destDatabase: destination,
        })
      } finally {
        source.closeSync()
        destination.closeSync()
      }

      if (stagingDirectory.exists) {
        stagingDirectory.delete()
      }
    } catch (restoreError) {
      this.restoreSafetyCopyIfPossible()
      throw restoreError
    }
  }

  private createSafetyCopyOfLiveDatabase(): void {
    try {
      try {
        deleteDatabaseSync(PRE_RESTORE_DATABASE_NAME)
      } catch {
        // No previous safety file.
      }

      const source = openDatabaseSync(DATABASE_NAME)
      const destination = openDatabaseSync(PRE_RESTORE_DATABASE_NAME)

      try {
        backupDatabaseSync({
          sourceDatabase: source,
          destDatabase: destination,
        })
      } finally {
        source.closeSync()
        destination.closeSync()
      }
    } catch {
      // Soft-fail: restore may still proceed without safety copy.
    }
  }

  private restoreSafetyCopyIfPossible(): void {
    try {
      try {
        deleteDatabaseSync(DATABASE_NAME)
      } catch {
        // Ignore.
      }

      const source = openDatabaseSync(PRE_RESTORE_DATABASE_NAME)
      const destination = openDatabaseSync(DATABASE_NAME)

      try {
        backupDatabaseSync({
          sourceDatabase: source,
          destDatabase: destination,
        })
      } finally {
        source.closeSync()
        destination.closeSync()
      }
    } catch {
      // Caller still receives the original restore error.
    }
  }
}
