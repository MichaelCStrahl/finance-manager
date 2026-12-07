import { ListUserBackupsUseCase } from '@/src/application/use-cases/list-user-backups'
import { InMemoryBackupFileStore } from '@/test/repositories/in-memory-backup-file-store'
import { InMemoryUserBackupsRepository } from '@/test/repositories/in-memory-user-backups-repository'

describe('List User Backups Use Case', () => {
  let userBackupsRepository: InMemoryUserBackupsRepository
  let backupFileStore: InMemoryBackupFileStore
  let sut: ListUserBackupsUseCase

  beforeEach(() => {
    userBackupsRepository = new InMemoryUserBackupsRepository()
    backupFileStore = new InMemoryBackupFileStore()
    sut = new ListUserBackupsUseCase(userBackupsRepository, backupFileStore)
  })

  it('marks ready backups as missing_file when file is gone', async () => {
    const backup = await userBackupsRepository.create({
      type: 'csv',
      fileName: 'export.csv',
      relativePath: 'backups/1/export.csv',
      sizeBytes: 10,
      appVersion: '1.1.0',
      status: 'ready',
    })

    const { backups } = await sut.execute()

    expect(backups[0]?.id).toBe(backup.id)
    expect(backups[0]?.status).toBe('missing_file')
  })

  it('keeps ready status when file still exists', async () => {
    const written = await backupFileStore.writeCsvBackup({
      backupId: 'b1',
      fileName: 'export.csv',
      csvContent: 'a',
    })

    await userBackupsRepository.create({
      id: 'b1',
      type: 'csv',
      fileName: 'export.csv',
      relativePath: written.relativePath,
      sizeBytes: written.sizeBytes,
      appVersion: '1.1.0',
      status: 'ready',
    })

    const { backups } = await sut.execute()

    expect(backups[0]?.status).toBe('ready')
  })
})
