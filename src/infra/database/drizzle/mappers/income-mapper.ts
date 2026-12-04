import type { InferSelectModel } from 'drizzle-orm'

import { incomes } from '@/src/infra/database/drizzle/schema/incomes'
import { parseOccurrenceAmountOverrides } from '@/src/shared/utils/parse-occurrence-amount-overrides'

export type IncomeRow = InferSelectModel<typeof incomes>

export class IncomeMapper {
  static toDomain(row: IncomeRow): Income {
    return {
      id: row.id,
      name: row.name,
      amountCents: row.amountCents,
      occurredOn: row.occurredOn,
      recurrenceType: row.recurrenceType,
      recurrenceMonths: row.recurrenceMonths,
      comment: row.comment,
      occurrenceAmountOverrides: parseOccurrenceAmountOverrides(
        row.occurrenceAmountOverrides,
      ),
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }
  }
}
