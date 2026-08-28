import { UpdateExpenseUseCase } from '@/src/application/use-cases/update-expense'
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
let sut: UpdateExpenseUseCase
let category: Category
let anotherCategory: Category
let paymentMethod: PaymentMethod
let anotherPaymentMethod: PaymentMethod

describe('Update Expense Use Case', () => {
  beforeEach(async () => {
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    inMemoryCategoriesRepository = new InMemoryCategoriesRepository()
    inMemoryPaymentMethodsRepository = new InMemoryPaymentMethodsRepository()
    inMemoryTagsRepository = new InMemoryTagsRepository()
    sut = new UpdateExpenseUseCase(
      inMemoryTagsRepository,
      inMemoryExpensesRepository,
      inMemoryCategoriesRepository,
      inMemoryPaymentMethodsRepository,
    )

    category = await inMemoryCategoriesRepository.create({
      name: 'Custos pessoais',
    })
    anotherCategory = await inMemoryCategoriesRepository.create({
      name: 'Custos profissionais',
    })
    paymentMethod = await inMemoryPaymentMethodsRepository.create({
      name: 'PIX',
      slug: 'pix',
    })
    anotherPaymentMethod = await inMemoryPaymentMethodsRepository.create({
      name: 'Cartão',
      slug: 'card',
    })
  })

  it('should be able to update a expense', async () => {
    const tag = await inMemoryTagsRepository.create({ name: 'Moradia' })

    const created = await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
      tagIds: [],
    })

    inMemoryExpensesRepository.items[0].updatedAt = '2020-01-01T00:00:00.000Z'

    const result = await sut.execute({
      id: created.id,
      name: 'Aluguel atualizado',
      amountCents: 160000,
      occurredOn: '2026-02-01',
      recurrenceType: 'fixed',
      recurrenceMonths: 3,
      categoryId: anotherCategory.id,
      paymentMethodId: anotherPaymentMethod.id,
      comment: 'Reajuste',
      tagIds: [tag.id],
    })

    expect(result.expense).toEqual(
      expect.objectContaining({
        id: created.id,
        name: 'Aluguel atualizado',
        amountCents: 160000,
        occurredOn: '2026-02-01',
        recurrenceType: 'fixed',
        recurrenceMonths: 3,
        categoryId: anotherCategory.id,
        paymentMethodId: anotherPaymentMethod.id,
        comment: 'Reajuste',
        tagIds: [tag.id],
        createdAt: created.createdAt,
      }),
    )
    expect(result.expense.createdAt).toBe(created.createdAt)
    expect(result.expense.updatedAt).not.toBe('2020-01-01T00:00:00.000Z')
    expect(inMemoryExpensesTagsRepository.items).toEqual([
      {
        expenseId: created.id,
        tagId: tag.id,
      },
    ])
  })

  it('should sync expense tags on update', async () => {
    const oldTag = await inMemoryTagsRepository.create({ name: 'Alimentação' })
    const newTag = await inMemoryTagsRepository.create({ name: 'Lazer' })

    const created = await inMemoryExpensesRepository.create({
      name: 'Compra',
      amountCents: 10000,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
      tagIds: [oldTag.id],
    })

    const result = await sut.execute({
      id: created.id,
      name: 'Compra',
      amountCents: 10000,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
      tagIds: [newTag.id],
    })

    expect(result.expense.tagIds).toEqual([newTag.id])
    expect(inMemoryExpensesTagsRepository.items).toEqual([
      {
        expenseId: created.id,
        tagId: newTag.id,
      },
    ])
  })

  it('should clear recurrenceMonths when changing from fixed to once', async () => {
    const created = await inMemoryExpensesRepository.create({
      name: 'Parcela',
      amountCents: 10000,
      occurredOn: '2026-01-01',
      recurrenceType: 'fixed',
      recurrenceMonths: 3,
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
      comment: '3x no cartão',
      tagIds: [],
    })

    const result = await sut.execute({
      id: created.id,
      name: 'Parcela',
      amountCents: 10000,
      occurredOn: '2026-01-01',
      recurrenceType: 'once',
      recurrenceMonths: null,
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
      comment: null,
      tagIds: [],
    })

    expect(result.expense.recurrenceType).toBe('once')
    expect(result.expense.recurrenceMonths).toBeNull()
    expect(result.expense.comment).toBeNull()
  })

  it('should not be able to update a expense that does not exist', async () => {
    await expect(
      sut.execute({
        id: 'non-existing-id',
        name: 'Aluguel atualizado',
        amountCents: 160000,
        occurredOn: '2026-02-01',
        recurrenceType: 'fixed',
        recurrenceMonths: 3,
        categoryId: anotherCategory.id,
        paymentMethodId: anotherPaymentMethod.id,
        comment: 'Reajuste',
        tagIds: ['tag-1'],
      }),
    ).rejects.toThrow('Expense not found.')
  })

  it('should not be able to update a expense with unknown category', async () => {
    const created = await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
    })

    await expect(
      sut.execute({
        id: created.id,
        name: 'Aluguel',
        amountCents: 150000,
        occurredOn: '2026-01-01',
        recurrenceType: 'indefinite',
        categoryId: 'non-existing-category',
        paymentMethodId: paymentMethod.id,
      }),
    ).rejects.toThrow('Category not found.')
  })

  it('should not be able to update a expense with unknown payment method', async () => {
    const created = await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
    })

    await expect(
      sut.execute({
        id: created.id,
        name: 'Aluguel',
        amountCents: 150000,
        occurredOn: '2026-01-01',
        recurrenceType: 'indefinite',
        categoryId: category.id,
        paymentMethodId: 'non-existing-payment-method',
      }),
    ).rejects.toThrow('Payment method not found.')
  })

  it('should not be able to update a expense with unknown tags', async () => {
    const created = await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      categoryId: category.id,
      paymentMethodId: paymentMethod.id,
    })

    await expect(
      sut.execute({
        id: created.id,
        name: 'Aluguel',
        amountCents: 150000,
        occurredOn: '2026-01-01',
        recurrenceType: 'indefinite',
        categoryId: category.id,
        paymentMethodId: paymentMethod.id,
        tagIds: ['non-existing-tag'],
      }),
    ).rejects.toThrow('One or more tags were not found.')
  })
})
