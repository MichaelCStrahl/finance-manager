import { CreateSqliteBackupUseCase } from '@/src/application/use-cases/create-sqlite-backup'
import { FixedAppVersionReader } from '@/test/repositories/fixed-app-version-reader'
import { FixedIdGenerator } from '@/test/repositories/fixed-id-generator'
import { InMemoryBackupFileStore } from '@/test/repositories/in-memory-backup-file-store'
import { InMemoryUserBackupsRepository } from '@/test/repositories/in-memory-user-backups-repository'

describe('Create Sqlite Backup Use Case', () => {
  let userBackupsRepository: InMemoryUserBackupsRepository
  let backupFileStore: InMemoryBackupFileStore
  let sut: CreateSqliteBackupUseCase

  beforeEach(() => {
    userBackupsRepository = new InMemoryUserBackupsRepository()
    backupFileStore = new InMemoryBackupFileStore()
    sut = new CreateSqliteBackupUseCase(
      userBackupsRepository,
      backupFileStore,
      new FixedIdGenerator(),
      new FixedAppVersionReader(),
    )
  })

  it('writes sqlite file and catalogs it without sharing', async () => {
    const { backup } = await sut.execute()

    expect(backup.type).toBe('sqlite')
    expect(backup.status).toBe('ready')
    expect(backup.fileName).toMatch(/^finance-manager-\d{4}-\d{2}-\d{2}\.db$/)
    expect(userBackupsRepository.items).toHaveLength(1)
    expect(backupFileStore.sharedPaths).toEqual([])
  })

  it('catalogs a failed backup when write fails', async () => {
    backupFileStore.writeSqliteBackup = async () => {
      throw new Error('disk full')
    }

    await expect(sut.execute()).rejects.toThrow('disk full')
    expect(userBackupsRepository.items[0]?.status).toBe('failed')
  })
})
