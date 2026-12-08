type ConfirmDeleteUserBackupAlert = {
  title: string
  message: string
  cancelLabel: string
  confirmLabel: string
}

export function buildConfirmDeleteUserBackupAlert(): ConfirmDeleteUserBackupAlert {
  return {
    title: 'Excluir backup?',
    message:
      'Remove o registro e o arquivo local deste aparelho. Cópias já salvas fora do app não são afetadas.',
    cancelLabel: 'Cancelar',
    confirmLabel: 'Excluir',
  }
}
