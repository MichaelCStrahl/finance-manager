import { DeleteCategoryUseCase } from '@/src/application/use-cases/delete-category'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryCategoriesRepository } from '@/test/repositories/in-memory-categories-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'

let inMemoryCategoriesRepository: InMemoryCategoriesRepository
let inMemoryExpensesTagsRepository: InMemoryExpensesTagsRepository
let inMemoryExpensesRepository: InMemoryExpensesRepository
let sut: DeleteCategoryUseCase

describe('Delete Category Use Case', () => {
  beforeEach(() => {
    inMemoryCategoriesRepository = new InMemoryCategoriesRepository()
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    sut = new DeleteCategoryUseCase(
      inMemoryExpensesRepository,
      inMemoryCategoriesRepository,
    )
  })

  it('should be able to delete a category that is not in use', async () => {
    const category = await inMemoryCategoriesRepository.create({
      name: 'Custos pessoais',
    })

    await sut.execute({ id: category.id })

    expect(inMemoryCategoriesRepository.items).toHaveLength(0)
  })

  it('should not be able to delete a category that does not exist', async () => {
    await expect(
      sut.execute({ id: 'non-existing-id' }),
    ).rejects.toThrow('Category not found.')
  })

  it('should not be able to delete a category linked to an expense', async () => {
    const category = await inMemoryCategoriesRepository.create({
      name: 'Custos fixos',
    })

    await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      categoryId: category.id,
      paymentMethodId: 'payment-1',
    })

    await expect(sut.execute({ id: category.id })).rejects.toThrow(
      'Category is in use and cannot be deleted.',
    )
    expect(inMemoryCategoriesRepository.items).toHaveLength(1)
  })
})
