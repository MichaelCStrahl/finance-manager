import { eq, sql } from 'drizzle-orm'
import { randomUUID } from 'expo-crypto'

import { amountForMonth } from '@/src/domain/amount-for-month'
import { isActiveInMonth } from '@/src/domain/is-active-in-month'
import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { incomes } from '@/src/infra/database/drizzle/schema/incomes'
import { IncomeMapper } from '@/src/infra/database/drizzle/mappers/income-mapper'
import { IncomesRepository } from '@/src/application/repositories/incomes-repository'
import { serializeOccurrenceAmountOverrides } from '@/src/shared/utils/serialize-occurrence-amount-overrides'

export class DrizzleIncomesRepository implements IncomesRepository {
  constructor(private db: DrizzleDb) { }

  async create(income: CreateIncomeData): Promise<Income> {
    const now = new Date().toISOString()

    const [row] = await this.db
      .insert(incomes)
      .values({
        id: randomUUID(),
        name: income.name,
        amountCents: income.amountCents,
        occurredOn: income.occurredOn,
        recurrenceType: income.recurrenceType,
        recurrenceMonths: income.recurrenceMonths ?? null,
        comment: income.comment ?? null,
        occurrenceAmountOverrides: serializeOccurrenceAmountOverrides(
          income.occurrenceAmountOverrides,
        ),
        createdAt: now,
        updatedAt: now,
      })
      .returning()

    return IncomeMapper.toDomain(row)
  }

  async update(id: string, income: UpdateIncomeData): Promise<Income> {
    const current = await this.findById(id)

    if (!current) {
      throw new Error('Income not found.')
    }

    const now = new Date().toISOString()
    const nextOverrides =
      income.occurrenceAmountOverrides !== undefined
        ? income.occurrenceAmountOverrides
        : current.occurrenceAmountOverrides

    const [row] = await this.db
      .update(incomes)
      .set({
        name: income.name,
        amountCents: income.amountCents,
        occurredOn: income.occurredOn,
        recurrenceType: income.recurrenceType,
        recurrenceMonths:
          income.recurrenceMonths !== undefined
            ? income.recurrenceMonths
            : current.recurrenceMonths,
        comment:
          income.comment !== undefined ? income.comment : current.comment,
        occurrenceAmountOverrides:
          serializeOccurrenceAmountOverrides(nextOverrides),
        updatedAt: now,
      })
      .where(eq(incomes.id, id))
      .returning()

    return IncomeMapper.toDomain(row)
  }

  async findById(id: string): Promise<Income | null> {
    const [row] = await this.db
      .select()
      .from(incomes)
      .where(eq(incomes.id, id))
      .limit(1)

    return row ? IncomeMapper.toDomain(row) : null
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.db
      .delete(incomes)
      .where(eq(incomes.id, id))
      .returning({ id: incomes.id })

    if (deleted.length === 0) {
      throw new Error('Income not found.')
    }
  }

  async listAll(): Promise<Income[]> {
    const rows = await this.db.select().from(incomes)

    return rows.map(IncomeMapper.toDomain)
  }

  async listByMonth(yearMonth: string): Promise<Income[]> {
    const rows = await this.db
      .select()
      .from(incomes)
      .where(sql`substr(${incomes.occurredOn}, 1, 7) <= ${yearMonth}`)

    return rows
      .map(IncomeMapper.toDomain)
      .filter((income) => isActiveInMonth(income, yearMonth))
  }

  async sumByMonth(yearMonth: string): Promise<number> {
    const items = await this.listByMonth(yearMonth)

    return items.reduce(
      (total, income) => total + amountForMonth(income, yearMonth),
      0,
    )
  }
}
