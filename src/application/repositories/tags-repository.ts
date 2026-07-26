export interface TagsRepository {
  create(tag: CreateTagData): Promise<Tag>
  list(): Promise<Tag[]>
  findById(id: string): Promise<Tag | null>
  findByName(name: string): Promise<Tag | null>
  findManyByIds(ids: string[]): Promise<Tag[]>
  delete(id: string): Promise<void>
}
