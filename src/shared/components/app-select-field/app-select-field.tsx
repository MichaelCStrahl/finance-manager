import {
  useAppSelectFieldViewModel,
  type AppSelectFieldViewModelParams,
} from '@/src/shared/components/app-select-field/useAppSelectField.viewModel'
import { AppSelectFieldView } from '@/src/shared/components/app-select-field/app-select-field.view'

export type { AppSelectOption } from '@/src/shared/components/app-select-field/useAppSelectField.viewModel'
export type AppSelectFieldProps<T extends string = string> =
  AppSelectFieldViewModelParams<T>

export function AppSelectField<T extends string = string>(
  props: AppSelectFieldProps<T>,
) {
  const viewModel = useAppSelectFieldViewModel(props)

  return <AppSelectFieldView {...viewModel} />
}
