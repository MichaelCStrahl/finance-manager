import type { UseFormReturn } from 'react-hook-form'

import type { TransactionFormFieldsValues } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'

export function toSharedForm<TFieldValues extends TransactionFormFieldsValues>(
  form: UseFormReturn<TFieldValues>,
): UseFormReturn<TransactionFormFieldsValues> {
  return form as unknown as UseFormReturn<TransactionFormFieldsValues>
}
