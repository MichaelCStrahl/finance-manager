import { toSelectOptions } from '@/src/shared/utils/to-select-options'
import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

export const HISTORY_FILTER_ALL_VALUE = ''

type HistoryFilterLookupLists = {
  categories: Array<{ id: string; name: string }>
  paymentMethods: Array<{ id: string; name: string }>
  tags: Array<{ id: string; name: string }>
}

export type HistoryFilterOptions = {
  categoryOptions: AppSelectOption[]
  paymentMethodOptions: AppSelectOption[]
  tagOptions: AppSelectOption[]
}

export function toHistoryFilterOptions({
  categories,
  paymentMethods,
  tags,
}: HistoryFilterLookupLists): HistoryFilterOptions {
  const allOption: AppSelectOption = {
    value: HISTORY_FILTER_ALL_VALUE,
    label: 'Todas',
  }

  return {
    categoryOptions: [allOption, ...toSelectOptions(categories)],
    paymentMethodOptions: [
      { value: HISTORY_FILTER_ALL_VALUE, label: 'Todas' },
      ...toSelectOptions(paymentMethods),
    ],
    tagOptions: [
      { value: HISTORY_FILTER_ALL_VALUE, label: 'Todas' },
      ...toSelectOptions(tags),
    ],
  }
}
