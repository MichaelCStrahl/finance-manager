export interface PaymentMethodsRepository {
  create(paymentMethod: CreatePaymentMethodData): Promise<PaymentMethod>
  list(): Promise<PaymentMethod[]>
  findById(id: string): Promise<PaymentMethod | null>
  findByName(name: string): Promise<PaymentMethod | null>
  findBySlug(slug: string): Promise<PaymentMethod | null>
  delete(id: string): Promise<void>
}
