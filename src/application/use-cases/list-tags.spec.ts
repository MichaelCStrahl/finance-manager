import { ListTagsUseCase } from '@/src/application/use-cases/list-tags'
import { InMemoryTagsRepository } from '@/test/repositories/in-memory-tags-repository'

let sut: ListTagsUseCase
let inMemoryTagsRepository: InMemoryTagsRepository

describe('List Tags Use Case', () => {
  beforeEach(() => {
    inMemoryTagsRepository = new InMemoryTagsRepository()
    sut = new ListTagsUseCase(inMemoryTagsRepository)
  })

  it('should be able to list tags', async () => {
    await inMemoryTagsRepository.create({ name: 'Alimentação' })
    await inMemoryTagsRepository.create({ name: 'Moradia', isSystem: true })

    const result = await sut.execute()

    expect(result.tags).toHaveLength(2)
    expect(result.tags).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: 'Alimentação', isSystem: false }),
        expect.objectContaining({ name: 'Moradia', isSystem: true }),
      ]),
    )
  })

  it('should return an empty list when there are no tags', async () => {
    const result = await sut.execute()

    expect(result.tags).toEqual([])
  })
})
