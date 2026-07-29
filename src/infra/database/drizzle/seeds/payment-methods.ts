import { randomUUID } from 'expo-crypto'

import type { DrizzleDb } from '@/src/infra/database/drizzle/client'

import { isTableEmpty } from '@/src/infra/database/drizzle/seeds/is-table-empty'
import { paymentMethods } from '@/src/infra/database/drizzle/schema/payment-methods'

export const SYSTEM_PAYMENT_METHOD_SEEDS = [
  { name: 'Cartão', slug: 'card' as const },
  { name: 'Dinheiro', slug: 'cash' as const },
  { name: 'PIX', slug: 'pix' as const },
  { name: 'Transferência', slug: 'transfer' as const },
  { name: 'Outros', slug: 'other' as const },
] as const

export async function seedPaymentMethods(
  db: DrizzleDb,
  now: string,
): Promise<void> {
  if (!(await isTableEmpty(db, paymentMethods))) {
    return
  }

  await db.insert(paymentMethods).values(
    SYSTEM_PAYMENT_METHOD_SEEDS.map((seed) => ({
      id: randomUUID(),
      name: seed.name,
      slug: seed.slug,
      isSystem: true,
      createdAt: now,
      updatedAt: now,
    })),
  )
}
