import type { AppDataReplaceStore } from '@/src/application/repositories/app-data-replace-store'
import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { categories } from '@/src/infra/database/drizzle/schema/categories'
import { expenseTags } from '@/src/infra/database/drizzle/schema/expense-tags'
import { expenses } from '@/src/infra/database/drizzle/schema/expenses'
import { incomes } from '@/src/infra/database/drizzle/schema/incomes'
import { paymentMethods } from '@/src/infra/database/drizzle/schema/payment-methods'
import { tags } from '@/src/infra/database/drizzle/schema/tags'
import type { CompleteExportCsvInput } from '@/src/shared/utils/build-complete-export-csv'
import { serializeOccurrenceAmountOverrides } from '@/src/shared/utils/serialize-occurrence-amount-overrides'

/**
 * Replaces financial tables from a parsed app CSV export (keeps user_backups).
 */
export class DrizzleAppDataReplaceStore implements AppDataReplaceStore {
  constructor(private db: DrizzleDb) {}

  async replaceFromExport(data: CompleteExportCsvInput): Promise<void> {
    await this.db.delete(expenseTags)
    await this.db.delete(expenses)
    await this.db.delete(incomes)
    await this.db.delete(categories)
    await this.db.delete(tags)
    await this.db.delete(paymentMethods)

    if (data.paymentMethods.length > 0) {
      await this.db.insert(paymentMethods).values(
        data.paymentMethods.map((paymentMethod) => ({
          id: paymentMethod.id,
          name: paymentMethod.name,
          slug: paymentMethod.slug,
          isSystem: paymentMethod.isSystem,
          createdAt: paymentMethod.createdAt,
          updatedAt: paymentMethod.updatedAt,
        })),
      )
    }

    if (data.categories.length > 0) {
      await this.db.insert(categories).values(
        data.categories.map((category) => ({
          id: category.id,
          name: category.name,
          color: category.color,
          isSystem: category.isSystem,
          createdAt: category.createdAt,
          updatedAt: category.updatedAt,
        })),
      )
    }

    if (data.tags.length > 0) {
      await this.db.insert(tags).values(
        data.tags.map((tag) => ({
          id: tag.id,
          name: tag.name,
          isSystem: tag.isSystem,
          createdAt: tag.createdAt,
          updatedAt: tag.updatedAt,
        })),
      )
    }

    if (data.incomes.length > 0) {
      await this.db.insert(incomes).values(
        data.incomes.map((income) => ({
          id: income.id,
          name: income.name,
          amountCents: income.amountCents,
          occurredOn: income.occurredOn,
          recurrenceType: income.recurrenceType,
          recurrenceMonths: income.recurrenceMonths,
          comment: income.comment,
          occurrenceAmountOverrides: serializeOccurrenceAmountOverrides(
            income.occurrenceAmountOverrides,
          ),
          createdAt: income.createdAt,
          updatedAt: income.updatedAt,
        })),
      )
    }

    if (data.expenses.length > 0) {
      await this.db.insert(expenses).values(
        data.expenses.map((expense) => ({
          id: expense.id,
          name: expense.name,
          amountCents: expense.amountCents,
          occurredOn: expense.occurredOn,
          recurrenceType: expense.recurrenceType,
          recurrenceMonths: expense.recurrenceMonths,
          categoryId: expense.categoryId,
          paymentMethodId: expense.paymentMethodId,
          comment: expense.comment,
          occurrenceAmountOverrides: serializeOccurrenceAmountOverrides(
            expense.occurrenceAmountOverrides,
          ),
          createdAt: expense.createdAt,
          updatedAt: expense.updatedAt,
        })),
      )
    }

    if (data.expenseTags.length > 0) {
      await this.db.insert(expenseTags).values(
        data.expenseTags.map((expenseTag) => ({
          expenseId: expenseTag.expenseId,
          tagId: expenseTag.tagId,
        })),
      )
    }
  }
}
