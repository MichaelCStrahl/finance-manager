import { ExpensesRepository } from '@/src/application/repositories/expenses-repository'
import { CategoriesRepository } from '@/src/application/repositories/categories-repository'

export interface DeleteCategoryUseCaseRequest {
  id: string
}

export class DeleteCategoryUseCase {
  constructor(
    private expensesRepository: ExpensesRepository,
    private categoriesRepository: CategoriesRepository,
  ) { }

  async execute({ id }: DeleteCategoryUseCaseRequest): Promise<void> {
    const existingCategory = await this.categoriesRepository.findById(id)

    if (!existingCategory) {
      throw new Error('Category not found.')
    }

    const expenses = await this.expensesRepository.findManyByCategoryId(id)

    if (expenses.length > 0) {
      throw new Error('Category is in use and cannot be deleted.')
    }

    await this.categoriesRepository.delete(id)
  }
}
