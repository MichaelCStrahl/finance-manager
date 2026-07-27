import { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'

export class InMemoryPaymentMethodsRepository
  implements PaymentMethodsRepository
{
  public items: PaymentMethod[] = []

  async create(
    paymentMethod: CreatePaymentMethodData,
  ): Promise<PaymentMethod> {
    const now = new Date().toISOString()

    const newPaymentMethod: PaymentMethod = {
      id: crypto.randomUUID(),
      name: paymentMethod.name,
      slug: paymentMethod.slug,
      isSystem: paymentMethod.isSystem ?? false,
      createdAt: now,
      updatedAt: now,
    }

    this.items.push(newPaymentMethod)

    return newPaymentMethod
  }

  async list(): Promise<PaymentMethod[]> {
    return this.items
  }

  async findById(id: string): Promise<PaymentMethod | null> {
    return this.items.find((item) => item.id === id) ?? null
  }

  async findByName(name: string): Promise<PaymentMethod | null> {
    return this.items.find((item) => item.name === name) ?? null
  }

  async findBySlug(slug: string): Promise<PaymentMethod | null> {
    return this.items.find((item) => item.slug === slug) ?? null
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id)

    if (index < 0) {
      throw new Error('Payment method not found.')
    }

    this.items.splice(index, 1)
  }
}
