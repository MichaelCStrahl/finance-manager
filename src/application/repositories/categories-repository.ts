export interface CategoriesRepository {
  create(category: CreateCategoryData): Promise<Category>
  list(): Promise<Category[]>
  findById(id: string): Promise<Category | null>
  findByName(name: string): Promise<Category | null>
  delete(id: string): Promise<void>
}
