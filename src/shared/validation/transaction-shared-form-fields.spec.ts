import { z } from 'zod'

import { transactionSharedFormFields } from '@/src/shared/validation/transaction-shared-form-fields'

const sharedFormSchema = z.object(transactionSharedFormFields)

describe('transactionSharedFormFields', () => {
  const validFields = {
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once' as const,
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: '',
  }

  it('should accept a complete shared form payload', () => {
    expect(sharedFormSchema.parse(validFields)).toEqual(validFields)
  })
})
