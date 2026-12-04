import type { FieldValues, UseFormReturn } from 'react-hook-form'

import type { TransactionFormFieldsValues } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'

/**
 * Narrows a concrete transaction form (income/expense) to the shared
 * field contract. Cast is intentional: the hook only touches shared keys.
 */
export function toSharedForm<
  TFieldValues extends TransactionFormFieldsValues,
  TContext = unknown,
  TTransformedValues extends FieldValues | undefined = undefined,
>(
  form: UseFormReturn<TFieldValues, TContext, TTransformedValues>,
): UseFormReturn<TransactionFormFieldsValues> {
  return form as unknown as UseFormReturn<TransactionFormFieldsValues>
}
