import type { AppSelectFieldViewModelParams } from '@/src/shared/components/app-select-field/app-select-field.types'

export function getSelectedValues<T extends string>(
  params: AppSelectFieldViewModelParams<T>,
): T[] {
  if (params.multiple === true) {
    return params.value
  }

  if (params.value == null) {
    return []
  }

  return [params.value]
}
