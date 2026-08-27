import type { UseFormReturn } from 'react-hook-form'

import { toSharedForm } from '@/src/shared/hooks/use-transaction-form-fields/helpers/to-shared-form'
import type { TransactionFormFieldsValues } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'

describe('toSharedForm', () => {
  it('should return the same form instance', () => {
    const form = {
      watch: () => undefined,
    } as unknown as UseFormReturn<TransactionFormFieldsValues>

    expect(toSharedForm(form)).toBe(form)
  })
})
