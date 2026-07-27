import { CreateExpenseUseCase } from '@/src/application/use-cases/create-expense'
import { InMemoryTagsRepository } from '@/test/repositories/in-memory-tags-repository'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryCategoriesRepository } from '@/test/repositories/in-memory-categories-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'
import { InMemoryPaymentMethodsRepository } from '@/test/repositories/in-memory-payment-methods-repository'

let inMemoryExpensesTagsRepository: InMemoryExpensesTagsRepository
let inMemoryExpensesRepository: InMemoryExpensesRepository
let inMemoryCategoriesRepository: InMemoryCategoriesRepository
let inMemoryPaymentMethodsRepository: InMemoryPaymentMethodsRepository
let inMemoryTagsRepository: InMemoryTagsRepository
let sut: CreateExpenseUseCase
let category: Category
let paymentMethod: PaymentMethod

describe('Create Expense Use Case', () => {
  beforeEach(async () => {
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    inMemoryCategoriesRepository = new InMemoryCategoriesRepository()
    inMemoryPaymentMethodsRepository = new InMemoryPaymentMethodsRepository()
    inMemoryTagsRepository = new InMemoryTagsRepository()
    sut = new CreateExpenseUseCase(
      inMemoryTagsRepository,
      inMemoryExpensesRepository,
      inMemoryCategoriesRepository,
      inMemoryPaymentMethodsRepository,
    )

    category = await inMemoryCategoriesRepository.create({
      name: 'Custos pessoais',
    })
    paymentMethod = await inMemoryPaymentMethodsRepository.create({
      name: 'PIX',
      slug: 'pix',
    })
  })

  it('should be able to create a expense', async () => {
    const tag = await inMemoryTagsRepository.create({ name: 'Alimentação' })

    const result = await sut.execute({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      recurrenceMonths: null,
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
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
        categoryId: category.id,
        paymentMethodId: paymentMethod.id,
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
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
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

  it('should not be able to create a expense with unknown category', async () => {
    await expect(
      sut.execute({
        name: 'Uber',
        amountCents: 5000,
        occurredOn: '2026-07-01',
        recurrenceType: 'once',
        categoryId: 'non-existing-category',
        paymentMethodId: paymentMethod.id,
      }),
    ).rejects.toThrow('Category not found.')
  })

  it('should not be able to create a expense with unknown payment method', async () => {
    await expect(
      sut.execute({
        name: 'Uber',
        amountCents: 5000,
        occurredOn: '2026-07-01',
        recurrenceType: 'once',
        categoryId: category.id,
        paymentMethodId: 'non-existing-payment-method',
      }),
    ).rejects.toThrow('Payment method not found.')
  })

  it('should not be able to create a expense with unknown tags', async () => {
    await expect(
      sut.execute({
        name: 'Uber',
        amountCents: 5000,
        occurredOn: '2026-07-01',
        recurrenceType: 'once',
        categoryId: category.id,
        paymentMethodId: paymentMethod.id,
        tagIds: ['non-existing-tag'],
      }),
    ).rejects.toThrow('One or more tags were not found.')
  })
})
