import { CategoriesRepository } from '@/src/application/repositories/categories-repository'

export interface ListCategoriesUseCaseResponse {
  categories: Category[]
}

export class ListCategoriesUseCase {
  constructor(private categoriesRepository: CategoriesRepository) {}

  async execute(): Promise<ListCategoriesUseCaseResponse> {
    const categories = await this.categoriesRepository.list()

    return { categories }
  }
}
