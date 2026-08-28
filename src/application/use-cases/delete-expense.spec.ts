import { DeleteExpenseUseCase } from '@/src/application/use-cases/delete-expense'
import { InMemoryTagsRepository } from '@/test/repositories/in-memory-tags-repository'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'

let inMemoryExpensesTagsRepository: InMemoryExpensesTagsRepository
let inMemoryExpensesRepository: InMemoryExpensesRepository
let inMemoryTagsRepository: InMemoryTagsRepository
let sut: DeleteExpenseUseCase

describe('Delete Expense Use Case', () => {
  beforeEach(() => {
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    inMemoryTagsRepository = new InMemoryTagsRepository()
    sut = new DeleteExpenseUseCase(inMemoryExpensesRepository)
  })

  it('should be able to delete a expense', async () => {
    const tag = await inMemoryTagsRepository.create({ name: 'Alimentação' })

    const created = await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
      tagIds: [tag.id],
    })

    await sut.execute({ id: created.id })

    expect(inMemoryExpensesRepository.items).toHaveLength(0)
    expect(inMemoryExpensesTagsRepository.items).toHaveLength(0)
  })

  it('should not be able to delete a expense that does not exist', async () => {
    await expect(
      sut.execute({ id: 'non-existing-id' }),
    ).rejects.toThrow('Expense not found.')
  })
})
