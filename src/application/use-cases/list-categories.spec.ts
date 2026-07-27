import { ListCategoriesUseCase } from '@/src/application/use-cases/list-categories'
import { InMemoryCategoriesRepository } from '@/test/repositories/in-memory-categories-repository'

let inMemoryCategoriesRepository: InMemoryCategoriesRepository
let sut: ListCategoriesUseCase

describe('List Categories Use Case', () => {
  beforeEach(() => {
    inMemoryCategoriesRepository = new InMemoryCategoriesRepository()
    sut = new ListCategoriesUseCase(inMemoryCategoriesRepository)
  })

  it('should be able to list categories', async () => {
    await inMemoryCategoriesRepository.create({ name: 'Custos pessoais' })
    await inMemoryCategoriesRepository.create({
      name: 'Custos fixos',
      color: '#00FF00',
      isSystem: true,
    })

    const result = await sut.execute()

    expect(result.categories).toHaveLength(2)
    expect(result.categories).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: 'Custos pessoais', isSystem: false }),
        expect.objectContaining({
          name: 'Custos fixos',
          color: '#00FF00',
          isSystem: true,
        }),
      ]),
    )
  })

  it('should return an empty list when there are no categories', async () => {
    const result = await sut.execute()

    expect(result.categories).toEqual([])
  })
})
