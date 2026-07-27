import { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'

export interface ListPaymentMethodsUseCaseResponse {
  paymentMethods: PaymentMethod[]
}

export class ListPaymentMethodsUseCase {
  constructor(private paymentMethodsRepository: PaymentMethodsRepository) {}

  async execute(): Promise<ListPaymentMethodsUseCaseResponse> {
    const paymentMethods = await this.paymentMethodsRepository.list()

    return { paymentMethods }
  }
}
