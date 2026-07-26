import { CreateTagUseCase } from '@/src/application/use-cases/create-tag'
import { InMemoryTagsRepository } from '@/test/repositories/in-memory-tags-repository'

let sut: CreateTagUseCase
let inMemoryTagsRepository: InMemoryTagsRepository

describe('Create Tag Use Case', () => {
  beforeEach(() => {
    inMemoryTagsRepository = new InMemoryTagsRepository()
    sut = new CreateTagUseCase(inMemoryTagsRepository)
  })

  it('should be able to create a tag', async () => {
    const result = await sut.execute({
      name: 'mercado',
    })

    expect(result.tag).toBeDefined()
    expect(inMemoryTagsRepository.items).toHaveLength(1)
    expect(inMemoryTagsRepository.items[0]).toEqual(result.tag)
    expect(inMemoryTagsRepository.items[0]).toEqual(
      expect.objectContaining({
        name: 'mercado',
        isSystem: false,
      }),
    )
  })

  it('should trim tag name before creating', async () => {
    const result = await sut.execute({
      name: '  lazer  ',
    })

    expect(result.tag.name).toBe('lazer')
  })

  it('should not be able to create a tag with empty name', async () => {
    await expect(
      sut.execute({
        name: '   ',
      }),
    ).rejects.toThrow('Tag name is required.')
  })

  it('should not be able to create a tag with duplicated name', async () => {
    await sut.execute({
      name: 'mercado',
    })

    await expect(
      sut.execute({
        name: 'mercado',
      }),
    ).rejects.toThrow('Tag name already exists.')
  })
})
