import { DeleteTagUseCase } from '@/src/application/use-cases/delete-tag'
import { InMemoryTagsRepository } from '@/test/repositories/in-memory-tags-repository'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'

let inMemoryTagsRepository: InMemoryTagsRepository
let inMemoryExpensesTagsRepository: InMemoryExpensesTagsRepository
let inMemoryExpensesRepository: InMemoryExpensesRepository
let sut: DeleteTagUseCase

describe('Delete Tag Use Case', () => {
  beforeEach(() => {
    inMemoryTagsRepository = new InMemoryTagsRepository()
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    sut = new DeleteTagUseCase(
      inMemoryTagsRepository,
      inMemoryExpensesTagsRepository,
    )
  })

  it('should be able to delete a tag that is not in use', async () => {
    const tag = await inMemoryTagsRepository.create({ name: 'Alimentação' })

    await sut.execute({ id: tag.id })

    expect(inMemoryTagsRepository.items).toHaveLength(0)
  })

  it('should not be able to delete a tag that does not exist', async () => {
    await expect(
      sut.execute({ id: 'non-existing-id' }),
    ).rejects.toThrow('Tag not found.')
  })

  it('should not be able to delete a tag that is linked to an expense', async () => {
    const tag = await inMemoryTagsRepository.create({ name: 'Alimentação' })

    await inMemoryExpensesRepository.create({
      name: 'Compra',
      amountCents: 10000,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
      tagIds: [tag.id],
    })

    await expect(sut.execute({ id: tag.id })).rejects.toThrow(
      'Tag is in use and cannot be deleted.',
    )
    expect(inMemoryTagsRepository.items).toHaveLength(1)
  })
})
