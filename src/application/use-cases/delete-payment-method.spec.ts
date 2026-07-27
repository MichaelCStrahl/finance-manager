import { DeletePaymentMethodUseCase } from '@/src/application/use-cases/delete-payment-method'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'
import { InMemoryPaymentMethodsRepository } from '@/test/repositories/in-memory-payment-methods-repository'

let inMemoryPaymentMethodsRepository: InMemoryPaymentMethodsRepository
let inMemoryExpensesTagsRepository: InMemoryExpensesTagsRepository
let inMemoryExpensesRepository: InMemoryExpensesRepository
let sut: DeletePaymentMethodUseCase

describe('Delete Payment Method Use Case', () => {
  beforeEach(() => {
    inMemoryPaymentMethodsRepository = new InMemoryPaymentMethodsRepository()
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    sut = new DeletePaymentMethodUseCase(
      inMemoryExpensesRepository,
      inMemoryPaymentMethodsRepository,
    )
  })

  it('should be able to delete a payment method that is not in use', async () => {
    const paymentMethod = await inMemoryPaymentMethodsRepository.create({
      name: 'PIX',
      slug: 'pix',
    })

    await sut.execute({ id: paymentMethod.id })

    expect(inMemoryPaymentMethodsRepository.items).toHaveLength(0)
  })

  it('should not be able to delete a payment method that does not exist', async () => {
    await expect(
      sut.execute({ id: 'non-existing-id' }),
    ).rejects.toThrow('Payment method not found.')
  })

  it('should not be able to delete a payment method linked to an expense', async () => {
    const paymentMethod = await inMemoryPaymentMethodsRepository.create({
      name: 'Cartão',
      slug: 'card',
    })

    await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      categoryId: 'category-1',
      paymentMethodId: paymentMethod.id,
    })

    await expect(sut.execute({ id: paymentMethod.id })).rejects.toThrow(
      'Payment method is in use and cannot be deleted.',
    )
    expect(inMemoryPaymentMethodsRepository.items).toHaveLength(1)
  })
})
