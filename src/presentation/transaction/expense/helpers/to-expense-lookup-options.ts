import { toSelectOptions } from '@/src/shared/utils/to-select-options'
import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

type ExpenseLookupLists = {
  categories: Array<{ id: string; name: string; isSystem?: boolean }>
  paymentMethods: Array<{ id: string; name: string; isSystem?: boolean }>
  tags: Array<{ id: string; name: string; isSystem?: boolean }>
}

export type ExpenseLookupOptions = {
  categoryOptions: AppSelectOption[]
  paymentMethodOptions: AppSelectOption[]
  tagOptions: AppSelectOption[]
}

/** Maps listed lookup entities into AppSelect options for the expense form. */
export function toExpenseLookupOptions({
  categories,
  paymentMethods,
  tags,
}: ExpenseLookupLists): ExpenseLookupOptions {
  return {
    categoryOptions: toSelectOptions(categories),
    paymentMethodOptions: toSelectOptions(paymentMethods, {
      deleteSystemItems: true,
    }),
    tagOptions: toSelectOptions(tags),
  }
}
