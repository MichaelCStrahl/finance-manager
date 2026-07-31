import { eq } from 'drizzle-orm'
import { randomUUID } from 'expo-crypto'

import type { DrizzleDb } from '@/src/infra/database/drizzle/client'
import { categories } from '@/src/infra/database/drizzle/schema/categories'
import { CategoryMapper } from '@/src/infra/database/drizzle/mappers/category-mapper'
import { CategoriesRepository } from '@/src/application/repositories/categories-repository'

export class DrizzleCategoriesRepository implements CategoriesRepository {
  constructor(private db: DrizzleDb) { }

  async create(category: CreateCategoryData): Promise<Category> {
    const now = new Date().toISOString()

    const [row] = await this.db
      .insert(categories)
      .values({
        id: randomUUID(),
        name: category.name,
        color: category.color ?? null,
        isSystem: category.isSystem ?? false,
        createdAt: now,
        updatedAt: now,
      })
      .returning()

    return CategoryMapper.toDomain(row)
  }

  async list(): Promise<Category[]> {
    const rows = await this.db.select().from(categories)

    return rows.map(CategoryMapper.toDomain)
  }

  async findById(id: string): Promise<Category | null> {
    const [row] = await this.db
      .select()
      .from(categories)
      .where(eq(categories.id, id))
      .limit(1)

    return row ? CategoryMapper.toDomain(row) : null
  }

  async findByName(name: string): Promise<Category | null> {
    const [row] = await this.db
      .select()
      .from(categories)
      .where(eq(categories.name, name))
      .limit(1)

    return row ? CategoryMapper.toDomain(row) : null
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.db
      .delete(categories)
      .where(eq(categories.id, id))
      .returning({ id: categories.id })

    if (deleted.length === 0) {
      throw new Error('Category not found.')
    }
  }
}
