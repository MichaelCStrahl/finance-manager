import { AppNavigationMenuView } from '@/src/shared/components/app-navigation-menu/app-navigation-menu.view'
import { useAppNavigationMenuViewModel } from '@/src/shared/components/app-navigation-menu/use-app-navigation-menu.viewModel'

export function AppNavigationMenu() {
  const viewModel = useAppNavigationMenuViewModel()

  return <AppNavigationMenuView {...viewModel} />
}
