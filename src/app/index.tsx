import { Stack } from 'expo-router'

import { HomeView } from '@/src/presentation/home/home.view'
import { useHomeViewModel } from '@/src/presentation/home/use-home.viewModel'

export default function HomeRoute() {
  const props = useHomeViewModel()

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <HomeView {...props} />
    </>
  )
}
