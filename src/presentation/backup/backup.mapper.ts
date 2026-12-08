import type { BackupListItem } from '@/src/presentation/backup/backup.types'
import { formatBytes } from '@/src/shared/utils/format-bytes'
import { formatDateTime } from '@/src/shared/utils/format-date-time'

function toTypeLabel(type: UserBackupType): string {
  if (type === 'csv') {
    return 'CSV'
  }

  return 'Banco SQLite'
}

function toStatusLabel(status: UserBackupStatus): string {
  if (status === 'ready') {
    return 'Disponível'
  }

  if (status === 'missing_file') {
    return 'Arquivo ausente'
  }

  return 'Falhou'
}

export function toBackupListItems(backups: UserBackup[]): BackupListItem[] {
  return backups.map((backup) => {
    const canShare = backup.status === 'ready'
    const canRestore = backup.type === 'sqlite' && backup.status === 'ready'

    return {
      id: backup.id,
      type: backup.type,
      typeLabel: toTypeLabel(backup.type),
      createdAtLabel: formatDateTime(backup.createdAt),
      sizeLabel: formatBytes(backup.sizeBytes),
      status: backup.status,
      statusLabel: toStatusLabel(backup.status),
      canShare,
      canRestore,
    }
  })
}
