import { Alert } from 'react-native'

import { buildConfirmDeleteTransactionAlert } from '@/src/presentation/transaction/helpers/build-confirm-delete-transaction-alert'

export function confirmDeleteTransaction(onConfirm: () => void) {
  const alert = buildConfirmDeleteTransactionAlert(onConfirm)

  Alert.alert(alert.title, alert.message, alert.buttons)
}
