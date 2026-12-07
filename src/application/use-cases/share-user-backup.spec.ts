import { ShareUserBackupUseCase } from '@/src/application/use-cases/share-user-backup'
import { InMemoryBackupFileStore } from '@/test/repositories/in-memory-backup-file-store'
import { InMemoryUserBackupsRepository } from '@/test/repositories/in-memory-user-backups-repository'

describe('Share User Backup Use Case', () => {
  let userBackupsRepository: InMemoryUserBackupsRepository
  let backupFileStore: InMemoryBackupFileStore
  let sut: ShareUserBackupUseCase

  beforeEach(() => {
    userBackupsRepository = new InMemoryUserBackupsRepository()
    backupFileStore = new InMemoryBackupFileStore()
    sut = new ShareUserBackupUseCase(userBackupsRepository, backupFileStore)
  })

  it('shares an existing backup file', async () => {
    const written = await backupFileStore.writeCsvBackup({
      backupId: 'b1',
      fileName: 'export.csv',
      csvContent: 'a,b',
    })

    const backup = await userBackupsRepository.create({
      id: 'b1',
      type: 'csv',
      fileName: 'export.csv',
      relativePath: written.relativePath,
      sizeBytes: written.sizeBytes,
      appVersion: '1.1.0',
      status: 'ready',
    })

    await sut.execute({ backupId: backup.id })

    expect(backupFileStore.sharedPaths).toEqual([written.relativePath])
  })

  it('marks missing_file and fails when file is gone', async () => {
    const backup = await userBackupsRepository.create({
      id: 'b1',
      type: 'sqlite',
      fileName: 'finance-manager.db',
      relativePath: 'backups/b1/finance-manager.db',
      sizeBytes: 10,
      appVersion: '1.1.0',
      status: 'ready',
    })

    await expect(sut.execute({ backupId: backup.id })).rejects.toThrow(
      'Backup file not found.',
    )
    expect(userBackupsRepository.items[0]?.status).toBe('missing_file')
  })
})
