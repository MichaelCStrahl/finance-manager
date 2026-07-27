type PaymentMethodSlug = 'card' | 'cash' | 'pix' | 'transfer' | 'other' | string

type PaymentMethod = {
  id: string
  name: string
  slug: PaymentMethodSlug
  isSystem: boolean
  createdAt: string
  updatedAt: string
}

type CreatePaymentMethodData = {
  name: string
  slug: PaymentMethodSlug
  isSystem?: boolean
}
