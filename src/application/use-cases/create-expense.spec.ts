import { CreateExpenseUseCase } from '@/src/application/use-cases/create-expense'
import { InMemoryTagsRepository } from '@/test/repositories/in-memory-tags-repository'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'

let inMemoryExpensesTagsRepository: InMemoryExpensesTagsRepository
let inMemoryExpensesRepository: InMemoryExpensesRepository
let inMemoryTagsRepository: InMemoryTagsRepository
let sut: CreateExpenseUseCase

describe('Create Expense Use Case', () => {
  beforeEach(() => {
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    inMemoryTagsRepository = new InMemoryTagsRepository()
    sut = new CreateExpenseUseCase(
      inMemoryExpensesRepository,
      inMemoryTagsRepository,
    )
  })

  it('should be able to create a expense', async () => {
    const tag = await inMemoryTagsRepository.create({ name: 'mercado' })

    const result = await sut.execute({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      recurrenceMonths: null,
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
      comment: 'Apartamento',
      tagIds: [tag.id],
    })

    expect(result.expense).toBeDefined()
    expect(inMemoryExpensesRepository.items).toHaveLength(1)
    expect(result.expense).toEqual(
      expect.objectContaining({
        name: 'Aluguel',
        amountCents: 150000,
        occurredOn: '2026-01-01',
        recurrenceType: 'indefinite',
        recurrenceMonths: null,
        categoryId: 'category-1',
        paymentMethodId: 'payment-1',
        comment: 'Apartamento',
        tagIds: [tag.id],
      }),
    )
    expect(inMemoryExpensesTagsRepository.items).toEqual([
      {
        expenseId: result.expense.id,
        tagId: tag.id,
      },
    ])
  })

  it('should apply default optional fields when omitted', async () => {
    const result = await sut.execute({
      name: 'Uber',
      amountCents: 5000,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
    })

    expect(result.expense).toEqual(
      expect.objectContaining({
        recurrenceMonths: null,
        comment: null,
        tagIds: [],
      }),
    )
    expect(inMemoryExpensesTagsRepository.items).toHaveLength(0)
  })

  it('should not be able to create a expense with unknown tags', async () => {
    await expect(
      sut.execute({
        name: 'Uber',
        amountCents: 5000,
        occurredOn: '2026-07-01',
        recurrenceType: 'once',
        categoryId: 'category-1',
        paymentMethodId: 'payment-1',
        tagIds: ['non-existing-tag'],
      }),
    ).rejects.toThrow('One or more tags were not found.')
  })
})
