import type { InferSelectModel } from 'drizzle-orm'

import { tags } from '@/src/infra/database/drizzle/schema/tags'

export type TagRow = InferSelectModel<typeof tags>

export class TagMapper {
  static toDomain(row: TagRow): Tag {
    return {
      id: row.id,
      name: row.name,
      isSystem: row.isSystem,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }
  }
}
