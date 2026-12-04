import { eq } from 'drizzle-orm'
import { sql } from 'drizzle-orm'

import type { OccurrenceAmountOverrides } from '@/src/domain/build-installment-schedule'
import { splitTotalIntoInstallmentPlan } from '@/src/infra/database/drizzle/data-migrations/split-total-into-installment-plan'
import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { expenses } from '@/src/infra/database/drizzle/schema/expenses'
import { incomes } from '@/src/infra/database/drizzle/schema/incomes'
import { parseOccurrenceAmountOverrides } from '@/src/shared/utils/parse-occurrence-amount-overrides'
import { serializeOccurrenceAmountOverrides } from '@/src/shared/utils/serialize-occurrence-amount-overrides'

const DATA_MIGRATION_ID = 'fixed_total_to_base_parcel_v1'

async function ensureDataMigrationsTable(db: DrizzleDb): Promise<void> {
  db.run(
    sql`CREATE TABLE IF NOT EXISTS data_migrations (
      id TEXT PRIMARY KEY NOT NULL,
      appliedAt TEXT NOT NULL
    )`,
  )
}

async function isDataMigrationApplied(
  db: DrizzleDb,
  id: string,
): Promise<boolean> {
  const rows = await db.all<{ id: string }>(
    sql`SELECT id FROM data_migrations WHERE id = ${id} LIMIT 1`,
  )

  return rows.length > 0
}

async function markDataMigrationApplied(
  db: DrizzleDb,
  id: string,
): Promise<void> {
  db.run(
    sql`INSERT INTO data_migrations (id, appliedAt) VALUES (${id}, ${new Date().toISOString()})`,
  )
}

function mergeOverrides(
  planOverrides: OccurrenceAmountOverrides | null,
  existingOverrides: OccurrenceAmountOverrides | null,
): OccurrenceAmountOverrides | null {
  if (planOverrides == null && existingOverrides == null) {
    return null
  }

  return {
    ...(planOverrides ?? {}),
    ...(existingOverrides ?? {}),
  }
}

/**
 * Converts fixed rows that still store the series total in amountCents
 * into base parcel + overrides (remainder / prior custom months).
 * Idempotent via data_migrations.
 */
export async function migrateFixedTotalToBaseParcel(
  db: DrizzleDb,
): Promise<void> {
  await ensureDataMigrationsTable(db)

  if (await isDataMigrationApplied(db, DATA_MIGRATION_ID)) {
    return
  }

  const incomeRows = await db
    .select()
    .from(incomes)
    .where(eq(incomes.recurrenceType, 'fixed'))

  for (const row of incomeRows) {
    if (row.recurrenceMonths == null || row.recurrenceMonths < 2) {
      continue
    }

    const plan = splitTotalIntoInstallmentPlan({
      totalCents: row.amountCents,
      months: row.recurrenceMonths,
      occurredOn: row.occurredOn,
    })

    const existingOverrides = parseOccurrenceAmountOverrides(
      row.occurrenceAmountOverrides,
    )

    await db
      .update(incomes)
      .set({
        amountCents: plan.amountCents,
        occurrenceAmountOverrides: serializeOccurrenceAmountOverrides(
          mergeOverrides(plan.occurrenceAmountOverrides, existingOverrides),
        ),
      })
      .where(eq(incomes.id, row.id))
  }

  const expenseRows = await db
    .select()
    .from(expenses)
    .where(eq(expenses.recurrenceType, 'fixed'))

  for (const row of expenseRows) {
    if (row.recurrenceMonths == null || row.recurrenceMonths < 2) {
      continue
    }

    const plan = splitTotalIntoInstallmentPlan({
      totalCents: row.amountCents,
      months: row.recurrenceMonths,
      occurredOn: row.occurredOn,
    })

    const existingOverrides = parseOccurrenceAmountOverrides(
      row.occurrenceAmountOverrides,
    )

    await db
      .update(expenses)
      .set({
        amountCents: plan.amountCents,
        occurrenceAmountOverrides: serializeOccurrenceAmountOverrides(
          mergeOverrides(plan.occurrenceAmountOverrides, existingOverrides),
        ),
      })
      .where(eq(expenses.id, row.id))
  }

  await markDataMigrationApplied(db, DATA_MIGRATION_ID)
}
