import { CategoriesRepository } from '@/src/application/repositories/categories-repository'

export interface CreateCategoryUseCaseRequest {
  name: string
  color?: string | null
}

export interface CreateCategoryUseCaseResponse {
  category: Category
}

export class CreateCategoryUseCase {
  constructor(private categoriesRepository: CategoriesRepository) {}

  async execute({
    name,
    color,
  }: CreateCategoryUseCaseRequest): Promise<CreateCategoryUseCaseResponse> {
    const trimmedName = name.trim()

    if (!trimmedName) {
      throw new Error('Category name is required.')
    }

    const existingCategory =
      await this.categoriesRepository.findByName(trimmedName)

    if (existingCategory) {
      throw new Error('Category name already exists.')
    }

    const category = await this.categoriesRepository.create({
      name: trimmedName,
      color,
    })

    return { category }
  }
}
