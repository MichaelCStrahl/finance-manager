import { DeleteUserBackupUseCase } from '@/src/application/use-cases/delete-user-backup'
import { InMemoryBackupFileStore } from '@/test/repositories/in-memory-backup-file-store'
import { InMemoryUserBackupsRepository } from '@/test/repositories/in-memory-user-backups-repository'

describe('Delete User Backup Use Case', () => {
  let userBackupsRepository: InMemoryUserBackupsRepository
  let backupFileStore: InMemoryBackupFileStore
  let sut: DeleteUserBackupUseCase

  beforeEach(() => {
    userBackupsRepository = new InMemoryUserBackupsRepository()
    backupFileStore = new InMemoryBackupFileStore()
    sut = new DeleteUserBackupUseCase(userBackupsRepository, backupFileStore)
  })

  it('deletes catalog entry and files', async () => {
    await backupFileStore.writeCsvBackup({
      backupId: 'b1',
      fileName: 'export.csv',
      csvContent: 'a',
    })

    await userBackupsRepository.create({
      id: 'b1',
      type: 'csv',
      fileName: 'export.csv',
      relativePath: 'backups/b1/export.csv',
      sizeBytes: 1,
      appVersion: '1.1.0',
      status: 'ready',
    })

    await sut.execute({ backupId: 'b1' })

    expect(userBackupsRepository.items).toHaveLength(0)
    expect(backupFileStore.deletedBackupIds).toEqual(['b1'])
  })
})
