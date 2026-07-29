import { randomUUID } from 'expo-crypto'

import type { DrizzleDb } from '@/src/infra/database/drizzle/client'

import { categories } from '@/src/infra/database/drizzle/schema/categories'
import { isTableEmpty } from '@/src/infra/database/drizzle/seeds/is-table-empty'

export const SYSTEM_CATEGORY_SEEDS = [
  { name: 'Custos pessoais', color: null as string | null },
  { name: 'Custos profissionais', color: null as string | null },
  { name: 'Custos fixos', color: null as string | null },
  { name: 'Outros', color: null as string | null },
] as const

export async function seedCategories(
  db: DrizzleDb,
  now: string,
): Promise<void> {
  if (!(await isTableEmpty(db, categories))) {
    return
  }

  await db.insert(categories).values(
    SYSTEM_CATEGORY_SEEDS.map((seed) => ({
      id: randomUUID(),
      name: seed.name,
      color: seed.color,
      isSystem: true,
      createdAt: now,
      updatedAt: now,
    })),
  )
}
