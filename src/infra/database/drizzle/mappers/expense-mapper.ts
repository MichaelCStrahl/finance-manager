import type { InferSelectModel } from 'drizzle-orm'

import { expenses } from '@/src/infra/database/drizzle/schema/expenses'
import { parseOccurrenceAmountOverrides } from '@/src/shared/utils/parse-occurrence-amount-overrides'

export type ExpenseRow = InferSelectModel<typeof expenses>

export class ExpenseMapper {
  static toDomain(row: ExpenseRow, tagIds: string[] = []): Expense {
    return {
      id: row.id,
      name: row.name,
      amountCents: row.amountCents,
      occurredOn: row.occurredOn,
      recurrenceType: row.recurrenceType,
      recurrenceMonths: row.recurrenceMonths,
      categoryId: row.categoryId,
      paymentMethodId: row.paymentMethodId,
      comment: row.comment,
      occurrenceAmountOverrides: parseOccurrenceAmountOverrides(
        row.occurrenceAmountOverrides,
      ),
      tagIds,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }
  }
}
