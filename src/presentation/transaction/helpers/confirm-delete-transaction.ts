import { Alert } from 'react-native'

export function confirmDeleteTransaction(onConfirm: () => void) {
  Alert.alert(
    'Excluir transação',
    'Tem certeza que deseja excluir este lançamento?',
    [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: onConfirm,
      },
    ],
  )
}
