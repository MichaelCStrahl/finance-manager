import type { InferSelectModel } from 'drizzle-orm'

import { paymentMethods } from '@/src/infra/database/drizzle/schema/payment-methods'

export type PaymentMethodRow = InferSelectModel<typeof paymentMethods>

export class PaymentMethodMapper {
  static toDomain(row: PaymentMethodRow): PaymentMethod {
    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      isSystem: row.isSystem,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }
  }
}
