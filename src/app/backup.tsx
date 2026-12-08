import { Stack } from 'expo-router'

import { BackupView } from '@/src/presentation/backup/backup.view'
import { useBackupViewModel } from '@/src/presentation/backup/use-backup.viewModel'

export default function BackupRoute() {
  const props = useBackupViewModel()

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <BackupView {...props} />
    </>
  )
}
