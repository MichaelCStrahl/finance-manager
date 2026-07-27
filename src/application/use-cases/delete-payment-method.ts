import { ExpensesRepository } from '@/src/application/repositories/expenses-repository'
import { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'

export interface DeletePaymentMethodUseCaseRequest {
  id: string
}

export class DeletePaymentMethodUseCase {
  constructor(
    private expensesRepository: ExpensesRepository,
    private paymentMethodsRepository: PaymentMethodsRepository,
  ) {}

  async execute({ id }: DeletePaymentMethodUseCaseRequest): Promise<void> {
    const existingPaymentMethod =
      await this.paymentMethodsRepository.findById(id)

    if (!existingPaymentMethod) {
      throw new Error('Payment method not found.')
    }

    const expenses =
      await this.expensesRepository.findManyByPaymentMethodId(id)

    if (expenses.length > 0) {
      throw new Error('Payment method is in use and cannot be deleted.')
    }

    await this.paymentMethodsRepository.delete(id)
  }
}
