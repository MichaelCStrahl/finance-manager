import { randomUUID } from 'expo-crypto'
import { eq, inArray } from 'drizzle-orm'

import { tags } from '@/src/infra/database/drizzle/schema/tags'
import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { TagMapper } from '@/src/infra/database/drizzle/mappers/tag-mapper'
import { TagsRepository } from '@/src/application/repositories/tags-repository'

export class DrizzleTagsRepository implements TagsRepository {
  constructor(private db: DrizzleDb) { }

  async create(tag: CreateTagData): Promise<Tag> {
    const now = new Date().toISOString()

    const [row] = await this.db
      .insert(tags)
      .values({
        id: randomUUID(),
        name: tag.name,
        isSystem: tag.isSystem ?? false,
        createdAt: now,
        updatedAt: now,
      })
      .returning()

    return TagMapper.toDomain(row)
  }

  async list(): Promise<Tag[]> {
    const rows = await this.db.select().from(tags)

    return rows.map(TagMapper.toDomain)
  }

  async findById(id: string): Promise<Tag | null> {
    const [row] = await this.db
      .select()
      .from(tags)
      .where(eq(tags.id, id))
      .limit(1)

    return row ? TagMapper.toDomain(row) : null
  }

  async findByName(name: string): Promise<Tag | null> {
    const [row] = await this.db
      .select()
      .from(tags)
      .where(eq(tags.name, name))
      .limit(1)

    return row ? TagMapper.toDomain(row) : null
  }

  async findManyByIds(ids: string[]): Promise<Tag[]> {
    if (ids.length === 0) {
      return []
    }

    const rows = await this.db
      .select()
      .from(tags)
      .where(inArray(tags.id, ids))

    return rows.map(TagMapper.toDomain)
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.db
      .delete(tags)
      .where(eq(tags.id, id))
      .returning({ id: tags.id })

    if (deleted.length === 0) {
      throw new Error('Tag not found.')
    }
  }
}
