import type { AppVersionReader } from '@/src/application/repositories/app-version-reader'
import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { CategoriesRepository } from '@/src/application/repositories/categories-repository'
import type { ExpensesRepository } from '@/src/application/repositories/expenses-repository'
import type { ExpensesTagsRepository } from '@/src/application/repositories/expenses-tags-repository'
import type { IdGenerator } from '@/src/application/repositories/id-generator'
import type { IncomesRepository } from '@/src/application/repositories/incomes-repository'
import type { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'
import type { TagsRepository } from '@/src/application/repositories/tags-repository'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'
import { buildCompleteExportCsv } from '@/src/domain/build-complete-export-csv'

export type CreateCsvBackupUseCaseResponse = {
  backup: UserBackup
}

export class CreateCsvBackupUseCase {
  constructor(
    private categoriesRepository: CategoriesRepository,
    private tagsRepository: TagsRepository,
    private paymentMethodsRepository: PaymentMethodsRepository,
    private incomesRepository: IncomesRepository,
    private expensesRepository: ExpensesRepository,
    private expensesTagsRepository: ExpensesTagsRepository,
    private userBackupsRepository: UserBackupsRepository,
    private backupFileStore: BackupFileStore,
    private idGenerator: IdGenerator,
    private appVersionReader: AppVersionReader,
  ) {}

  async execute(): Promise<CreateCsvBackupUseCaseResponse> {
    const backupId = this.idGenerator.generate()
    const createdAt = new Date().toISOString()
    const fileName = `finance-manager-export-${createdAt.slice(0, 10)}.csv`
    const appVersion = this.appVersionReader.read()
    const relativePath = `backups/${backupId}/${fileName}`

    const [
      categories,
      tags,
      paymentMethods,
      incomes,
      expenses,
      expenseTags,
    ] = await Promise.all([
      this.categoriesRepository.list(),
      this.tagsRepository.list(),
      this.paymentMethodsRepository.list(),
      this.incomesRepository.listAll(),
      this.expensesRepository.listAll(),
      this.expensesTagsRepository.listAll(),
    ])

    const csvContent = buildCompleteExportCsv({
      categories,
      tags,
      paymentMethods,
      incomes,
      expenses,
      expenseTags,
    })

    let written

    try {
      written = await this.backupFileStore.writeCsvBackup({
        backupId,
        fileName,
        csvContent,
      })
    } catch (error) {
      await this.userBackupsRepository.create({
        id: backupId,
        type: 'csv',
        createdAt,
        fileName,
        relativePath,
        sizeBytes: 0,
        appVersion,
        status: 'failed',
      })
      throw error
    }

    const backup = await this.userBackupsRepository.create({
      id: backupId,
      type: 'csv',
      createdAt,
      fileName,
      relativePath: written.relativePath,
      sizeBytes: written.sizeBytes,
      appVersion,
      status: 'ready',
    })

    return { backup }
  }
}
