import { randomUUID } from 'expo-crypto'

import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { CategoriesRepository } from '@/src/application/repositories/categories-repository'
import type { ExpensesRepository } from '@/src/application/repositories/expenses-repository'
import type { ExpensesTagsRepository } from '@/src/application/repositories/expenses-tags-repository'
import type { IncomesRepository } from '@/src/application/repositories/incomes-repository'
import type { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'
import type { TagsRepository } from '@/src/application/repositories/tags-repository'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'
import { buildCompleteExportCsv } from '@/src/shared/utils/build-complete-export-csv'
import { getAppVersion } from '@/src/shared/utils/get-app-version'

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
  ) {}

  async execute(): Promise<CreateCsvBackupUseCaseResponse> {
    const backupId = randomUUID()
    const createdAt = new Date().toISOString()
    const fileName = `finance-manager-export-${createdAt.slice(0, 10)}.csv`
    const appVersion = getAppVersion()
    // TODO: drop catalogCreated flag — record failed status only when write fails,
    // without a boolean tracking whether the ready row was already created.
    let catalogCreated = false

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

    try {
      const written = await this.backupFileStore.writeCsvBackup({
        backupId,
        fileName,
        csvContent,
      })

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
      catalogCreated = true

      return { backup }
    } catch (error) {
      if (!catalogCreated) {
        await this.userBackupsRepository.create({
          id: backupId,
          type: 'csv',
          createdAt,
          fileName,
          relativePath: `backups/${backupId}/${fileName}`,
          sizeBytes: 0,
          appVersion,
          status: 'failed',
        })
      }

      throw error
    }
  }
}
