import { randomUUID } from 'expo-crypto'

import type { DrizzleDb } from '@/src/infra/database/drizzle/client'

import { tags } from '@/src/infra/database/drizzle/schema/tags'
import { isTableEmpty } from '@/src/infra/database/drizzle/seeds/is-table-empty'

export const SYSTEM_TAG_SEEDS = [
  { name: 'Moradia' },
  { name: 'Alimentação' },
  { name: 'Transporte' },
  { name: 'Saúde' },
  { name: 'Lazer' },
  { name: 'Educação' },
  { name: 'Outros' },
] as const

export async function seedTags(db: DrizzleDb, now: string): Promise<void> {
  if (!(await isTableEmpty(db, tags))) {
    return
  }

  await db.insert(tags).values(
    SYSTEM_TAG_SEEDS.map((seed) => ({
      id: randomUUID(),
      name: seed.name,
      isSystem: true,
      createdAt: now,
      updatedAt: now,
    })),
  )
}
