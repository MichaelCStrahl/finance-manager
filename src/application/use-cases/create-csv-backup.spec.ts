import { CreateCsvBackupUseCase } from '@/src/application/use-cases/create-csv-backup'
import { FixedAppVersionReader } from '@/test/repositories/fixed-app-version-reader'
import { FixedIdGenerator } from '@/test/repositories/fixed-id-generator'
import { InMemoryBackupFileStore } from '@/test/repositories/in-memory-backup-file-store'
import { InMemoryCategoriesRepository } from '@/test/repositories/in-memory-categories-repository'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'
import { InMemoryIncomesRepository } from '@/test/repositories/in-memory-incomes-repository'
import { InMemoryPaymentMethodsRepository } from '@/test/repositories/in-memory-payment-methods-repository'
import { InMemoryTagsRepository } from '@/test/repositories/in-memory-tags-repository'
import { InMemoryUserBackupsRepository } from '@/test/repositories/in-memory-user-backups-repository'

describe('Create Csv Backup Use Case', () => {
  let categoriesRepository: InMemoryCategoriesRepository
  let tagsRepository: InMemoryTagsRepository
  let paymentMethodsRepository: InMemoryPaymentMethodsRepository
  let incomesRepository: InMemoryIncomesRepository
  let expensesTagsRepository: InMemoryExpensesTagsRepository
  let expensesRepository: InMemoryExpensesRepository
  let userBackupsRepository: InMemoryUserBackupsRepository
  let backupFileStore: InMemoryBackupFileStore
  let sut: CreateCsvBackupUseCase

  beforeEach(() => {
    categoriesRepository = new InMemoryCategoriesRepository()
    tagsRepository = new InMemoryTagsRepository()
    paymentMethodsRepository = new InMemoryPaymentMethodsRepository()
    incomesRepository = new InMemoryIncomesRepository()
    expensesTagsRepository = new InMemoryExpensesTagsRepository()
    expensesRepository = new InMemoryExpensesRepository(expensesTagsRepository)
    userBackupsRepository = new InMemoryUserBackupsRepository()
    backupFileStore = new InMemoryBackupFileStore()

    sut = new CreateCsvBackupUseCase(
      categoriesRepository,
      tagsRepository,
      paymentMethodsRepository,
      incomesRepository,
      expensesRepository,
      expensesTagsRepository,
      userBackupsRepository,
      backupFileStore,
      new FixedIdGenerator(),
      new FixedAppVersionReader(),
    )
  })

  it('writes csv file and catalogs it without sharing', async () => {
    await categoriesRepository.create({ name: 'Moradia' })
    await incomesRepository.create({
      name: 'Salário',
      amountCents: 100000,
      occurredOn: '2026-01-05',
      recurrenceType: 'once',
    })

    const { backup } = await sut.execute()

    expect(backup.type).toBe('csv')
    expect(backup.status).toBe('ready')
    expect(backup.fileName).toMatch(
      /^finance-manager-export-\d{4}-\d{2}-\d{2}\.csv$/,
    )
    expect(userBackupsRepository.items).toHaveLength(1)
    expect(backupFileStore.sharedPaths).toEqual([])

    const stored = backupFileStore.files.get(backup.relativePath)
    expect(stored?.content.startsWith('\uFEFF')).toBe(true)
    expect(stored?.content).toContain('entity,id,name')
    expect(stored?.content).toContain('category,')
    expect(stored?.content).toContain('income,')
  })

  it('catalogs a failed backup when write fails', async () => {
    backupFileStore.writeCsvBackup = async () => {
      throw new Error('disk full')
    }

    await expect(sut.execute()).rejects.toThrow('disk full')
    expect(userBackupsRepository.items[0]?.status).toBe('failed')
  })
})
