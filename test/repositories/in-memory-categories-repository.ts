import { CategoriesRepository } from '@/src/application/repositories/categories-repository'

export class InMemoryCategoriesRepository implements CategoriesRepository {
  public items: Category[] = []

  async create(category: CreateCategoryData): Promise<Category> {
    const now = new Date().toISOString()

    const newCategory: Category = {
      id: crypto.randomUUID(),
      name: category.name,
      color: category.color ?? null,
      isSystem: category.isSystem ?? false,
      createdAt: now,
      updatedAt: now,
    }

    this.items.push(newCategory)

    return newCategory
  }

  async list(): Promise<Category[]> {
    return this.items
  }

  async findById(id: string): Promise<Category | null> {
    return this.items.find((item) => item.id === id) ?? null
  }

  async findByName(name: string): Promise<Category | null> {
    return this.items.find((item) => item.name === name) ?? null
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id)

    if (index < 0) {
      throw new Error('Category not found.')
    }

    this.items.splice(index, 1)
  }
}
