import { Stack } from 'expo-router'

import { HomeView } from '@/src/presentation/home/home.view'
import { useHomeViewModel } from '@/src/presentation/home/useHome.viewModel'
import { NewTransactionView } from '@/src/presentation/new-transaction/new-transaction.view'
import { useNewTransactionViewModel } from '@/src/presentation/new-transaction/useNewTransaction.viewModel'

export default function HomeRoute() {
  const home = useHomeViewModel()
  const newTransaction = useNewTransactionViewModel({
    isOpen: home.isNewTransactionSheetOpen,
    onCreated: () => {
      home.onCloseNewTransactionSheet()
      home.reload()
    },
  })

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <HomeView {...home}>
        <NewTransactionView {...newTransaction} />
      </HomeView>
    </>
  )
}
