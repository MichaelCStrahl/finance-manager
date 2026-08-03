import { HomeView } from '@/src/presentation/home/home.view'
import { useHomeViewModel } from '@/src/presentation/home/useHome.viewModel'

export default function HomeRoute() {
  const props = useHomeViewModel()

  return <HomeView {...props} />
}
