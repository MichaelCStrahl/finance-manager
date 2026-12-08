import type { AppSessionReloader } from '@/src/application/repositories/app-session-reloader'
import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { DrizzleDb } from '@/src/infra/database/drizzle/client'

import { CreateTagUseCase } from '@/src/application/use-cases/create-tag'
import { CreateIncomeUseCase } from '@/src/application/use-cases/create-income'
import { CreateExpenseUseCase } from '@/src/application/use-cases/create-expense'
import { CreateCategoryUseCase } from '@/src/application/use-cases/create-category'
import { CreatePaymentMethodUseCase } from '@/src/application/use-cases/create-payment-method'
import { CreateCsvBackupUseCase } from '@/src/application/use-cases/create-csv-backup'
import { CreateSqliteBackupUseCase } from '@/src/application/use-cases/create-sqlite-backup'

import { DeleteTagUseCase } from '@/src/application/use-cases/delete-tag'
import { DeleteIncomeUseCase } from '@/src/application/use-cases/delete-income'
import { DeleteExpenseUseCase } from '@/src/application/use-cases/delete-expense'
import { DeleteCategoryUseCase } from '@/src/application/use-cases/delete-category'
import { DeletePaymentMethodUseCase } from '@/src/application/use-cases/delete-payment-method'
import { DeleteUserBackupUseCase } from '@/src/application/use-cases/delete-user-backup'

import { GetMonthSummaryUseCase } from '@/src/application/use-cases/get-month-summary'

import { ListTagsUseCase } from '@/src/application/use-cases/list-tags'
import { ListCategoriesUseCase } from '@/src/application/use-cases/list-categories'
import { ListPaymentMethodsUseCase } from '@/src/application/use-cases/list-payment-methods'
import { ListIncomesByMonthUseCase } from '@/src/application/use-cases/list-incomes-by-month'
import { ListExpensesByMonthUseCase } from '@/src/application/use-cases/list-expenses-by-month'
import { ListUserBackupsUseCase } from '@/src/application/use-cases/list-user-backups'

import { SumIncomesByMonthUseCase } from '@/src/application/use-cases/sum-incomes-by-month'
import { SumExpensesByMonthUseCase } from '@/src/application/use-cases/sum-expenses-by-month'

import { UpdateIncomeUseCase } from '@/src/application/use-cases/update-income'
import { UpdateExpenseUseCase } from '@/src/application/use-cases/update-expense'

import { ShareUserBackupUseCase } from '@/src/application/use-cases/share-user-backup'
import { RestoreSqliteBackupUseCase } from '@/src/application/use-cases/restore-sqlite-backup'
import { ImportBackupFromDeviceUseCase } from '@/src/application/use-cases/import-backup-from-device'

import { DrizzleTagsRepository } from '@/src/infra/database/drizzle/repositories/drizzle-tags-repository'
import { DrizzleIncomesRepository } from '@/src/infra/database/drizzle/repositories/drizzle-incomes-repository'
import { DrizzleExpensesRepository } from '@/src/infra/database/drizzle/repositories/drizzle-expenses-repository'
import { DrizzleCategoriesRepository } from '@/src/infra/database/drizzle/repositories/drizzle-categories-repository'
import { DrizzleExpensesTagsRepository } from '@/src/infra/database/drizzle/repositories/drizzle-expenses-tags-repository'
import { DrizzlePaymentMethodsRepository } from '@/src/infra/database/drizzle/repositories/drizzle-payment-methods-repository'
import { DrizzleUserBackupsRepository } from '@/src/infra/database/drizzle/repositories/drizzle-user-backups-repository'
import { ExpoBackupFileStore } from '@/src/infra/database/drizzle/backup-file-store/expo-backup-file-store'
import { ExpoAppVersionReader } from '@/src/infra/system/expo-app-version-reader'
import { ExpoIdGenerator } from '@/src/infra/system/expo-id-generator'

/**
 * Composition root: liga DrizzleDb → repositórios → use cases.
 * ViewModels consomem só `useCases` (via `useDependencies`).
 */
export type AppDependencies = {
  db: DrizzleDb
  repositories: {
    tags: DrizzleTagsRepository
    incomes: DrizzleIncomesRepository
    expenses: DrizzleExpensesRepository
    categories: DrizzleCategoriesRepository
    expensesTags: DrizzleExpensesTagsRepository
    paymentMethods: DrizzlePaymentMethodsRepository
    userBackups: DrizzleUserBackupsRepository
  }
  useCases: {
    createTag: CreateTagUseCase
    listTags: ListTagsUseCase
    deleteTag: DeleteTagUseCase
    createCategory: CreateCategoryUseCase
    listCategories: ListCategoriesUseCase
    deleteCategory: DeleteCategoryUseCase
    createPaymentMethod: CreatePaymentMethodUseCase
    listPaymentMethods: ListPaymentMethodsUseCase
    deletePaymentMethod: DeletePaymentMethodUseCase
    createIncome: CreateIncomeUseCase
    updateIncome: UpdateIncomeUseCase
    deleteIncome: DeleteIncomeUseCase
    listIncomesByMonth: ListIncomesByMonthUseCase
    sumIncomesByMonth: SumIncomesByMonthUseCase
    createExpense: CreateExpenseUseCase
    updateExpense: UpdateExpenseUseCase
    deleteExpense: DeleteExpenseUseCase
    listExpensesByMonth: ListExpensesByMonthUseCase
    sumExpensesByMonth: SumExpensesByMonthUseCase
    getMonthSummary: GetMonthSummaryUseCase
    createCsvBackup: CreateCsvBackupUseCase
    createSqliteBackup: CreateSqliteBackupUseCase
    listUserBackups: ListUserBackupsUseCase
    shareUserBackup: ShareUserBackupUseCase
    deleteUserBackup: DeleteUserBackupUseCase
    restoreSqliteBackup: RestoreSqliteBackupUseCase
    importBackupFromDevice: ImportBackupFromDeviceUseCase
  }
}

export type CreateDependenciesOptions = {
  appSessionReloader?: AppSessionReloader
  backupFileStore?: BackupFileStore
}

const unconfiguredAppSessionReloader: AppSessionReloader = {
  async reload() {
    throw new Error('App session reloader is not configured.')
  },
}

export function createDependencies(
  db: DrizzleDb,
  options: CreateDependenciesOptions = {},
): AppDependencies {
  const tags = new DrizzleTagsRepository(db)
  const incomes = new DrizzleIncomesRepository(db)
  const categories = new DrizzleCategoriesRepository(db)
  const expensesTags = new DrizzleExpensesTagsRepository(db)
  const paymentMethods = new DrizzlePaymentMethodsRepository(db)
  const expenses = new DrizzleExpensesRepository(db, expensesTags)
  const userBackups = new DrizzleUserBackupsRepository(db)

  const backupFileStore =
    options.backupFileStore ?? new ExpoBackupFileStore(db)
  const appSessionReloader =
    options.appSessionReloader ?? unconfiguredAppSessionReloader
  const idGenerator = new ExpoIdGenerator()
  const appVersionReader = new ExpoAppVersionReader()

  const restoreSqliteBackup = new RestoreSqliteBackupUseCase(
    userBackups,
    backupFileStore,
    appSessionReloader,
  )

  return {
    db,
    repositories: {
      tags,
      incomes,
      expenses,
      categories,
      expensesTags,
      paymentMethods,
      userBackups,
    },
    useCases: {
      createTag: new CreateTagUseCase(tags),
      listTags: new ListTagsUseCase(tags),
      deleteTag: new DeleteTagUseCase(tags, expensesTags),
      createCategory: new CreateCategoryUseCase(categories),
      listCategories: new ListCategoriesUseCase(categories),
      deleteCategory: new DeleteCategoryUseCase(expenses, categories),
      createPaymentMethod: new CreatePaymentMethodUseCase(paymentMethods),
      listPaymentMethods: new ListPaymentMethodsUseCase(paymentMethods),
      deletePaymentMethod: new DeletePaymentMethodUseCase(
        expenses,
        paymentMethods,
      ),
      createIncome: new CreateIncomeUseCase(incomes),
      updateIncome: new UpdateIncomeUseCase(incomes),
      deleteIncome: new DeleteIncomeUseCase(incomes),
      listIncomesByMonth: new ListIncomesByMonthUseCase(incomes),
      sumIncomesByMonth: new SumIncomesByMonthUseCase(incomes),
      createExpense: new CreateExpenseUseCase(
        tags,
        expenses,
        categories,
        paymentMethods,
      ),
      updateExpense: new UpdateExpenseUseCase(
        tags,
        expenses,
        categories,
        paymentMethods,
      ),
      deleteExpense: new DeleteExpenseUseCase(expenses),
      listExpensesByMonth: new ListExpensesByMonthUseCase(expenses),
      sumExpensesByMonth: new SumExpensesByMonthUseCase(expenses),
      getMonthSummary: new GetMonthSummaryUseCase(incomes, expenses),
      createCsvBackup: new CreateCsvBackupUseCase(
        categories,
        tags,
        paymentMethods,
        incomes,
        expenses,
        expensesTags,
        userBackups,
        backupFileStore,
        idGenerator,
        appVersionReader,
      ),
      createSqliteBackup: new CreateSqliteBackupUseCase(
        userBackups,
        backupFileStore,
        idGenerator,
        appVersionReader,
      ),
      listUserBackups: new ListUserBackupsUseCase(
        userBackups,
        backupFileStore,
      ),
      shareUserBackup: new ShareUserBackupUseCase(
        userBackups,
        backupFileStore,
      ),
      deleteUserBackup: new DeleteUserBackupUseCase(
        userBackups,
        backupFileStore,
      ),
      restoreSqliteBackup,
      importBackupFromDevice: new ImportBackupFromDeviceUseCase(
        backupFileStore,
        restoreSqliteBackup,
      ),
    },
  }
}
