import { buildConfirmDeleteTransactionAlert } from '@/src/presentation/transaction/helpers/build-confirm-delete-transaction-alert'

describe('buildConfirmDeleteTransactionAlert', () => {
  it('should build the destructive confirm alert copy and actions', () => {
    const onConfirm = jest.fn()
    const alert = buildConfirmDeleteTransactionAlert(onConfirm)

    expect(alert.title).toBe('Excluir transação')
    expect(alert.message).toBe(
      'Tem certeza que deseja excluir este lançamento?',
    )
    expect(alert.buttons).toEqual([
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: onConfirm,
      },
    ])
  })
})
