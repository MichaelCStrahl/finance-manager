import type { AppSessionReloader } from '@/src/application/repositories/app-session-reloader'
import { RestoreSqliteBackupUseCase } from '@/src/application/use-cases/restore-sqlite-backup'
import { InMemoryBackupFileStore } from '@/test/repositories/in-memory-backup-file-store'
import { InMemoryUserBackupsRepository } from '@/test/repositories/in-memory-user-backups-repository'

describe('Restore Sqlite Backup Use Case', () => {
  let userBackupsRepository: InMemoryUserBackupsRepository
  let backupFileStore: InMemoryBackupFileStore
  let reloadCalls: number
  let appSessionReloader: AppSessionReloader
  let sut: RestoreSqliteBackupUseCase

  beforeEach(() => {
    userBackupsRepository = new InMemoryUserBackupsRepository()
    backupFileStore = new InMemoryBackupFileStore()
    reloadCalls = 0
    appSessionReloader = {
      reload: async () => {
        reloadCalls += 1
      },
    }
    sut = new RestoreSqliteBackupUseCase(
      userBackupsRepository,
      backupFileStore,
      appSessionReloader,
    )
  })

  it('restores from catalog and reloads the session', async () => {
    const written = await backupFileStore.writeSqliteBackup({
      backupId: 'b1',
      fileName: 'finance-manager.db',
    })

    await userBackupsRepository.create({
      id: 'b1',
      type: 'sqlite',
      fileName: 'finance-manager.db',
      relativePath: written.relativePath,
      sizeBytes: written.sizeBytes,
      appVersion: '1.1.0',
      status: 'ready',
    })

    await sut.execute({ source: 'catalog', backupId: 'b1' })

    expect(backupFileStore.restoredRelativePaths).toEqual([written.relativePath])
    expect(reloadCalls).toBe(1)
  })

  it('rejects csv backups', async () => {
    await userBackupsRepository.create({
      id: 'b2',
      type: 'csv',
      fileName: 'export.csv',
      relativePath: 'backups/b2/export.csv',
      sizeBytes: 1,
      appVersion: '1.1.0',
      status: 'ready',
    })

    await expect(
      sut.execute({ source: 'catalog', backupId: 'b2' }),
    ).rejects.toThrow('Only SQLite backups can be restored.')
    expect(reloadCalls).toBe(0)
  })

  it('reloads the session when restore fails after starting replace', async () => {
    const written = await backupFileStore.writeSqliteBackup({
      backupId: 'b3',
      fileName: 'finance-manager.db',
    })

    await userBackupsRepository.create({
      id: 'b3',
      type: 'sqlite',
      fileName: 'finance-manager.db',
      relativePath: written.relativePath,
      sizeBytes: written.sizeBytes,
      appVersion: '1.1.0',
      status: 'ready',
    })

    backupFileStore.failRestore = true

    await expect(
      sut.execute({ source: 'catalog', backupId: 'b3' }),
    ).rejects.toThrow('Restore failed.')
    // Live SQLite handle is closed during replace — reconnect even on failure.
    expect(reloadCalls).toBe(1)
  })

  it('restores from an external uri', async () => {
    await sut.execute({ source: 'external', uri: 'file:///tmp/backup.db' })

    expect(backupFileStore.restoredExternalUris).toEqual([
      'file:///tmp/backup.db',
    ])
    expect(reloadCalls).toBe(1)
  })
})
