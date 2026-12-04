import { Stack } from 'expo-router'

import { HistoryView } from '@/src/presentation/history/history.view'
import { useHistoryViewModel } from '@/src/presentation/history/use-history.viewModel'

export default function HistoryRoute() {
  const props = useHistoryViewModel()

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <HistoryView {...props} />
    </>
  )
}
