import { eq } from 'drizzle-orm'
import { randomUUID } from 'expo-crypto'

import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { paymentMethods } from '@/src/infra/database/drizzle/schema/payment-methods'
import { PaymentMethodMapper } from '@/src/infra/database/drizzle/mappers/payment-method-mapper'
import { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'

export class DrizzlePaymentMethodsRepository
  implements PaymentMethodsRepository {
  constructor(private db: DrizzleDb) { }

  async create(
    paymentMethod: CreatePaymentMethodData,
  ): Promise<PaymentMethod> {
    const now = new Date().toISOString()

    const [row] = await this.db
      .insert(paymentMethods)
      .values({
        id: randomUUID(),
        name: paymentMethod.name,
        slug: paymentMethod.slug,
        isSystem: paymentMethod.isSystem ?? false,
        createdAt: now,
        updatedAt: now,
      })
      .returning()

    return PaymentMethodMapper.toDomain(row)
  }

  async list(): Promise<PaymentMethod[]> {
    const rows = await this.db.select().from(paymentMethods)

    return rows.map(PaymentMethodMapper.toDomain)
  }

  async findById(id: string): Promise<PaymentMethod | null> {
    const [row] = await this.db
      .select()
      .from(paymentMethods)
      .where(eq(paymentMethods.id, id))
      .limit(1)

    return row ? PaymentMethodMapper.toDomain(row) : null
  }

  async findByName(name: string): Promise<PaymentMethod | null> {
    const [row] = await this.db
      .select()
      .from(paymentMethods)
      .where(eq(paymentMethods.name, name))
      .limit(1)

    return row ? PaymentMethodMapper.toDomain(row) : null
  }

  async findBySlug(slug: string): Promise<PaymentMethod | null> {
    const [row] = await this.db
      .select()
      .from(paymentMethods)
      .where(eq(paymentMethods.slug, slug))
      .limit(1)

    return row ? PaymentMethodMapper.toDomain(row) : null
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.db
      .delete(paymentMethods)
      .where(eq(paymentMethods.id, id))
      .returning({ id: paymentMethods.id })

    if (deleted.length === 0) {
      throw new Error('Payment method not found.')
    }
  }
}
