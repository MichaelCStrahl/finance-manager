import { CreateCategoryUseCase } from '@/src/application/use-cases/create-category'
import { InMemoryCategoriesRepository } from '@/test/repositories/in-memory-categories-repository'

let inMemoryCategoriesRepository: InMemoryCategoriesRepository
let sut: CreateCategoryUseCase

describe('Create Category Use Case', () => {
  beforeEach(() => {
    inMemoryCategoriesRepository = new InMemoryCategoriesRepository()
    sut = new CreateCategoryUseCase(inMemoryCategoriesRepository)
  })

  it('should be able to create a category', async () => {
    const result = await sut.execute({
      name: 'Custos pessoais',
      color: '#FF0000',
    })

    expect(result.category).toBeDefined()
    expect(inMemoryCategoriesRepository.items).toHaveLength(1)
    expect(inMemoryCategoriesRepository.items[0]).toEqual(result.category)
    expect(inMemoryCategoriesRepository.items[0]).toEqual(
      expect.objectContaining({
        name: 'Custos pessoais',
        color: '#FF0000',
        isSystem: false,
      }),
    )
  })

  it('should trim category name and default color to null', async () => {
    const result = await sut.execute({
      name: '  Custos profissionais  ',
    })

    expect(result.category).toEqual(
      expect.objectContaining({
        name: 'Custos profissionais',
        color: null,
      }),
    )
  })

  it('should not be able to create a category with empty name', async () => {
    await expect(
      sut.execute({
        name: '   ',
      }),
    ).rejects.toThrow('Category name is required.')
  })

  it('should not be able to create a category with duplicated name', async () => {
    await sut.execute({
      name: 'Custos pessoais',
    })

    await expect(
      sut.execute({
        name: 'Custos pessoais',
      }),
    ).rejects.toThrow('Category name already exists.')
  })
})
