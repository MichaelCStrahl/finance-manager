type ConfirmImportBackupAlert = {
  title: string
  message: string
  cancelLabel: string
  confirmLabel: string
}

export function buildConfirmImportBackupAlert(): ConfirmImportBackupAlert {
  return {
    title: 'Importar do dispositivo?',
    message:
      'Isso substitui todos os dados atuais por um backup SQLite. Continuar?',
    cancelLabel: 'Cancelar',
    confirmLabel: 'Importar',
  }
}
