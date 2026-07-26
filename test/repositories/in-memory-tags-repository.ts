import { TagsRepository } from '@/src/application/repositories/tags-repository'

export class InMemoryTagsRepository implements TagsRepository {
  public items: Tag[] = []

  async create(tag: CreateTagData): Promise<Tag> {
    const now = new Date().toISOString()

    const newTag: Tag = {
      id: crypto.randomUUID(),
      name: tag.name,
      isSystem: tag.isSystem ?? false,
      createdAt: now,
      updatedAt: now,
    }

    this.items.push(newTag)

    return newTag
  }

  async list(): Promise<Tag[]> {
    return this.items
  }

  async findById(id: string): Promise<Tag | null> {
    return this.items.find((item) => item.id === id) ?? null
  }

  async findByName(name: string): Promise<Tag | null> {
    return this.items.find((item) => item.name === name) ?? null
  }

  async findManyByIds(ids: string[]): Promise<Tag[]> {
    return this.items.filter((item) => ids.includes(item.id))
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id)

    if (index < 0) {
      throw new Error('Tag not found.')
    }

    this.items.splice(index, 1)
  }
}
