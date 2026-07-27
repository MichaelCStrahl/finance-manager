import { CreatePaymentMethodUseCase } from '@/src/application/use-cases/create-payment-method'
import { InMemoryPaymentMethodsRepository } from '@/test/repositories/in-memory-payment-methods-repository'

let inMemoryPaymentMethodsRepository: InMemoryPaymentMethodsRepository
let sut: CreatePaymentMethodUseCase

describe('Create Payment Method Use Case', () => {
  beforeEach(() => {
    inMemoryPaymentMethodsRepository = new InMemoryPaymentMethodsRepository()
    sut = new CreatePaymentMethodUseCase(inMemoryPaymentMethodsRepository)
  })

  it('should be able to create a payment method', async () => {
    const result = await sut.execute({
      name: 'PIX',
      slug: 'pix',
    })

    expect(result.paymentMethod).toBeDefined()
    expect(inMemoryPaymentMethodsRepository.items).toHaveLength(1)
    expect(inMemoryPaymentMethodsRepository.items[0]).toEqual(
      result.paymentMethod,
    )
    expect(inMemoryPaymentMethodsRepository.items[0]).toEqual(
      expect.objectContaining({
        name: 'PIX',
        slug: 'pix',
        isSystem: false,
      }),
    )
  })

  it('should trim name and slug before creating', async () => {
    const result = await sut.execute({
      name: '  Cartão  ',
      slug: '  card  ',
    })

    expect(result.paymentMethod).toEqual(
      expect.objectContaining({
        name: 'Cartão',
        slug: 'card',
      }),
    )
  })

  it('should not be able to create a payment method with empty name', async () => {
    await expect(
      sut.execute({
        name: '   ',
        slug: 'pix',
      }),
    ).rejects.toThrow('Payment method name is required.')
  })

  it('should not be able to create a payment method with empty slug', async () => {
    await expect(
      sut.execute({
        name: 'PIX',
        slug: '   ',
      }),
    ).rejects.toThrow('Payment method slug is required.')
  })

  it('should not be able to create a payment method with duplicated name', async () => {
    await sut.execute({
      name: 'PIX',
      slug: 'pix',
    })

    await expect(
      sut.execute({
        name: 'PIX',
        slug: 'other',
      }),
    ).rejects.toThrow('Payment method name already exists.')
  })

  it('should not be able to create a payment method with duplicated slug', async () => {
    await sut.execute({
      name: 'PIX',
      slug: 'pix',
    })

    await expect(
      sut.execute({
        name: 'Pix Instantâneo',
        slug: 'pix',
      }),
    ).rejects.toThrow('Payment method slug already exists.')
  })
})
