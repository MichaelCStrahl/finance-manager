import { AppSegmentedControlView } from '@/src/shared/components/app-segmented-control/app-segmented-control.view'
import {
  useAppSegmentedControlViewModel,
  type AppSegmentedControlViewModelParams,
} from '@/src/shared/components/app-segmented-control/useAppSegmentedControl.viewModel'

export type { AppSegmentedOption } from '@/src/shared/components/app-segmented-control/useAppSegmentedControl.viewModel'
export type AppSegmentedControlProps<T extends string> =
  AppSegmentedControlViewModelParams<T>

export function AppSegmentedControl<T extends string>(
  props: AppSegmentedControlProps<T>,
) {
  const viewModel = useAppSegmentedControlViewModel(props)

  return <AppSegmentedControlView {...viewModel} />
}
