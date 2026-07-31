import type { InferSelectModel } from 'drizzle-orm'

import { categories } from '@/src/infra/database/drizzle/schema/categories'

export type CategoryRow = InferSelectModel<typeof categories>

export class CategoryMapper {
  static toDomain(row: CategoryRow): Category {
    return {
      id: row.id,
      name: row.name,
      color: row.color,
      isSystem: row.isSystem,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }
  }
}
