import type { AppSessionReloader } from '@/src/application/repositories/app-session-reloader'
import { ImportBackupFromDeviceUseCase } from '@/src/application/use-cases/import-backup-from-device'
import { RestoreSqliteBackupUseCase } from '@/src/application/use-cases/restore-sqlite-backup'
import { InMemoryBackupFileStore } from '@/test/repositories/in-memory-backup-file-store'
import { InMemoryUserBackupsRepository } from '@/test/repositories/in-memory-user-backups-repository'

describe('Import Backup From Device Use Case', () => {
  let backupFileStore: InMemoryBackupFileStore
  let userBackupsRepository: InMemoryUserBackupsRepository
  let reloadCalls: number
  let appSessionReloader: AppSessionReloader
  let restoreSqliteBackup: RestoreSqliteBackupUseCase
  let sut: ImportBackupFromDeviceUseCase

  beforeEach(() => {
    backupFileStore = new InMemoryBackupFileStore()
    userBackupsRepository = new InMemoryUserBackupsRepository()
    reloadCalls = 0
    appSessionReloader = {
      reload: async () => {
        reloadCalls += 1
      },
    }
    restoreSqliteBackup = new RestoreSqliteBackupUseCase(
      userBackupsRepository,
      backupFileStore,
      appSessionReloader,
    )
    sut = new ImportBackupFromDeviceUseCase(
      backupFileStore,
      restoreSqliteBackup,
    )
  })

  it('returns cancelled when the picker is dismissed', async () => {
    backupFileStore.nextPickedFile = null

    await expect(sut.execute()).resolves.toEqual({ outcome: 'cancelled' })
    expect(reloadCalls).toBe(0)
  })

  it('restores a picked sqlite file', async () => {
    backupFileStore.nextPickedFile = {
      uri: 'file:///tmp/finance-manager.db',
      fileName: 'finance-manager.db',
    }

    await expect(sut.execute()).resolves.toEqual({
      outcome: 'restored_sqlite',
    })
    expect(backupFileStore.restoredExternalUris).toEqual([
      'file:///tmp/finance-manager.db',
    ])
    expect(reloadCalls).toBe(1)
  })

  it('rejects csv files instead of importing them', async () => {
    backupFileStore.nextPickedFile = {
      uri: 'file:///tmp/export.csv',
      fileName: 'finance-manager-export.csv',
    }

    await expect(sut.execute()).rejects.toThrow(
      'CSV files cannot be restored. Use a SQLite backup.',
    )
    expect(backupFileStore.restoredExternalUris).toEqual([])
    expect(reloadCalls).toBe(0)
  })

  it('rejects unsupported file names', async () => {
    backupFileStore.nextPickedFile = {
      uri: 'file:///tmp/photo.jpg',
      fileName: 'photo.jpg',
    }

    await expect(sut.execute()).rejects.toThrow(
      'Selected file is not a supported backup.',
    )
    expect(reloadCalls).toBe(0)
  })
})
