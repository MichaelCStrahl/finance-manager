import type { InferSelectModel } from 'drizzle-orm'

import { incomes } from '@/src/infra/database/drizzle/schema/incomes'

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
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }
  }
}
