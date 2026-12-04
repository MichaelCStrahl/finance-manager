import { AppDrawerView } from '@/src/shared/components/app-drawer/app-drawer.view'
import {
  useAppDrawerViewModel,
  type AppDrawerViewModelParams,
} from '@/src/shared/components/app-drawer/use-app-drawer.viewModel'

export type { AppDrawerItem } from '@/src/shared/components/app-drawer/app-drawer.types'
export type AppDrawerProps = AppDrawerViewModelParams

export function AppDrawer(props: AppDrawerProps) {
  const viewModel = useAppDrawerViewModel(props)

  return <AppDrawerView {...viewModel} />
}
