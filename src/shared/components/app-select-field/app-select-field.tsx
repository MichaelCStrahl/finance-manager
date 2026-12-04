import { AppSelectFieldView } from '@/src/shared/components/app-select-field/app-select-field.view'
import { useAppSelectFieldViewModel } from '@/src/shared/components/app-select-field/use-app-select-field.viewModel'
import type { AppSelectFieldViewModelParams } from '@/src/shared/components/app-select-field/app-select-field.types'

export type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field.types'
export type AppSelectFieldProps<T extends string = string> =
  AppSelectFieldViewModelParams<T>

export function AppSelectField<T extends string = string>(
  props: AppSelectFieldProps<T>,
) {
  const viewModel = useAppSelectFieldViewModel(props)

  return <AppSelectFieldView {...viewModel} />
}
