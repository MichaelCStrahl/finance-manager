type ConfirmDeleteAlertButton = {
  text: string
  style?: 'cancel' | 'destructive'
  onPress?: () => void
}

export type ConfirmDeleteTransactionAlert = {
  title: string
  message: string
  buttons: ConfirmDeleteAlertButton[]
}

export function buildConfirmDeleteTransactionAlert(
  onConfirm: () => void,
): ConfirmDeleteTransactionAlert {
  return {
    title: 'Excluir transação',
    message: 'Tem certeza que deseja excluir este lançamento?',
    buttons: [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: onConfirm,
      },
    ],
  }
}
