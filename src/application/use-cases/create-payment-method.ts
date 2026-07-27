import { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'

export interface CreatePaymentMethodUseCaseRequest {
  name: string
  slug: PaymentMethodSlug
}

export interface CreatePaymentMethodUseCaseResponse {
  paymentMethod: PaymentMethod
}

export class CreatePaymentMethodUseCase {
  constructor(private paymentMethodsRepository: PaymentMethodsRepository) {}

  async execute({
    name,
    slug,
  }: CreatePaymentMethodUseCaseRequest): Promise<CreatePaymentMethodUseCaseResponse> {
    const trimmedName = name.trim()
    const trimmedSlug = slug.trim()

    if (!trimmedName) {
      throw new Error('Payment method name is required.')
    }

    if (!trimmedSlug) {
      throw new Error('Payment method slug is required.')
    }

    const existingByName =
      await this.paymentMethodsRepository.findByName(trimmedName)

    if (existingByName) {
      throw new Error('Payment method name already exists.')
    }

    const existingBySlug =
      await this.paymentMethodsRepository.findBySlug(trimmedSlug)

    if (existingBySlug) {
      throw new Error('Payment method slug already exists.')
    }

    const paymentMethod = await this.paymentMethodsRepository.create({
      name: trimmedName,
      slug: trimmedSlug,
    })

    return { paymentMethod }
  }
}
