type ConfirmRestoreBackupAlert = {
  title: string
  message: string
  cancelLabel: string
  confirmLabel: string
}

export function buildConfirmRestoreBackupAlert(): ConfirmRestoreBackupAlert {
  return {
    title: 'Restaurar backup?',
    message:
      'Isso substitui todos os dados atuais por este backup. Continuar?',
    cancelLabel: 'Cancelar',
    confirmLabel: 'Restaurar',
  }
}
