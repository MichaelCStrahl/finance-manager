const FALLBACK_MESSAGE =
  'Não foi possível concluir a operação de backup.'

const DOMAIN_ERROR_MESSAGES: Record<string, string> = {
  'Sharing is not available on this device.':
    'Compartilhamento indisponível neste dispositivo.',
  'Backup file not found.': 'Arquivo de backup não encontrado.',
  'Only SQLite backups can be restored.':
    'Só é possível restaurar backups do banco SQLite.',
  'User backup not found.': 'Backup não encontrado.',
  'Cannot share a failed backup.':
    'Não é possível compartilhar um backup que falhou.',
  'Cannot restore a failed backup.':
    'Não é possível restaurar um backup que falhou.',
  'Selected backup file not found.': 'Arquivo selecionado não encontrado.',
  'Selected file is not a supported backup.':
    'O arquivo selecionado não é um backup suportado.',
  'CSV files cannot be restored. Use a SQLite backup.':
    'Arquivos CSV não podem ser restaurados. Use um backup SQLite.',
  'Could not create restore safety copy.':
    'Não foi possível criar a cópia de segurança. O restore foi cancelado.',
  'Restore failed and safety copy is missing.':
    'O restore falhou e não havia cópia de segurança para reverter.',
  'SQLite directory is not available on this platform.':
    'Armazenamento SQLite indisponível neste dispositivo.',
  'Restore failed.': 'Falha ao restaurar o backup.',
}

export function toBackupActionErrorMessage(error: unknown): string {
  if (!(error instanceof Error) || error.message.trim().length === 0) {
    return FALLBACK_MESSAGE
  }

  const mappedMessage = DOMAIN_ERROR_MESSAGES[error.message]

  if (mappedMessage == null) {
    return FALLBACK_MESSAGE
  }

  return mappedMessage
}
