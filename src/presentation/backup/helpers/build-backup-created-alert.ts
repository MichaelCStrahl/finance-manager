type BackupCreatedAlert = {
  title: string
  message: string
  confirmLabel: string
}

export function buildBackupCreatedAlert(
  type: UserBackupType,
): BackupCreatedAlert {
  if (type === 'csv') {
    return {
      title: 'Backup CSV criado',
      message:
        'Backup criado. Use Compartilhar no item da lista para guardar fora do app.',
      confirmLabel: 'OK',
    }
  }

  return {
    title: 'Backup SQLite criado',
    message:
      'Backup criado. Use Compartilhar no item da lista para guardar fora do app.',
    confirmLabel: 'OK',
  }
}
