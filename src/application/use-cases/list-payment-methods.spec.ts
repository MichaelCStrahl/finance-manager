import { ListPaymentMethodsUseCase } from '@/src/application/use-cases/list-payment-methods'
import { InMemoryPaymentMethodsRepository } from '@/test/repositories/in-memory-payment-methods-repository'

let inMemoryPaymentMethodsRepository: InMemoryPaymentMethodsRepository
let sut: ListPaymentMethodsUseCase

describe('List Payment Methods Use Case', () => {
  beforeEach(() => {
    inMemoryPaymentMethodsRepository = new InMemoryPaymentMethodsRepository()
    sut = new ListPaymentMethodsUseCase(inMemoryPaymentMethodsRepository)
  })

  it('should be able to list payment methods', async () => {
    await inMemoryPaymentMethodsRepository.create({
      name: 'PIX',
      slug: 'pix',
    })
    await inMemoryPaymentMethodsRepository.create({
      name: 'Cartão',
      slug: 'card',
      isSystem: true,
    })

    const result = await sut.execute()

    expect(result.paymentMethods).toHaveLength(2)
    expect(result.paymentMethods).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: 'PIX', slug: 'pix', isSystem: false }),
        expect.objectContaining({
          name: 'Cartão',
          slug: 'card',
          isSystem: true,
        }),
      ]),
    )
  })

  it('should return an empty list when there are no payment methods', async () => {
    const result = await sut.execute()

    expect(result.paymentMethods).toEqual([])
  })
})
