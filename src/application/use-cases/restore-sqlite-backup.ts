import type { AppSessionReloader } from '@/src/application/repositories/app-session-reloader'
import type { BackupFileStore } from '@/src/application/repositories/backup-file-store'
import type { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'

export type RestoreSqliteBackupUseCaseRequest =
  | { source: 'catalog'; backupId: string }
  | { source: 'external'; uri: string }

export class RestoreSqliteBackupUseCase {
  constructor(
    private userBackupsRepository: UserBackupsRepository,
    private backupFileStore: BackupFileStore,
    private appSessionReloader: AppSessionReloader,
  ) {}

  async execute(request: RestoreSqliteBackupUseCaseRequest): Promise<void> {
    if (request.source === 'catalog') {
      const relativePath = await this.resolveCatalogRelativePath(
        request.backupId,
      )

      await this.restoreAndReload(() =>
        this.backupFileStore.restoreFromRelativePath(relativePath),
      )
      return
    }

    await this.restoreAndReload(() =>
      this.backupFileStore.restoreFromExternalUri(request.uri),
    )
  }

  /**
   * Replace closes the live SQLite handle. Reload reconnects DI.
   * Notices ride along so feedback survives remount.
   * After an error notice + reload we do not rethrow: rethrow races the
   * remount and the Backup ViewModel maps native errors to a generic banner.
   */
  private async restoreAndReload(
    restore: () => Promise<void>,
  ): Promise<void> {
    try {
      await restore()
      await this.appSessionReloader.reload({
        notice: {
          kind: 'success',
          title: 'Backup restaurado',
          message: 'Os dados foram substituídos pelo backup selecionado.',
        },
      })
    } catch (error) {
      await this.appSessionReloader.reload({
        notice: {
          kind: 'error',
          title: 'Falha ao restaurar',
          message: toRestoreNoticeMessage(error),
        },
      })
    }
  }

  private async resolveCatalogRelativePath(backupId: string): Promise<string> {
    const backup = await this.userBackupsRepository.findById(backupId)

    if (!backup) {
      throw new Error('User backup not found.')
    }

    if (backup.type !== 'sqlite') {
      throw new Error('Only SQLite backups can be restored.')
    }

    if (backup.status === 'failed') {
      throw new Error('Cannot restore a failed backup.')
    }

    const exists = await this.backupFileStore.fileExists(backup.relativePath)

    if (!exists) {
      await this.userBackupsRepository.update(backup.id, {
        status: 'missing_file',
      })
      throw new Error('Backup file not found.')
    }

    return backup.relativePath
  }
}

const FALLBACK_RESTORE_NOTICE =
  'Não foi possível restaurar o backup.'

const RESTORE_NOTICE_MESSAGES: Record<string, string> = {
  'Could not create restore safety copy.':
    'Não foi possível criar a cópia de segurança. O restore foi cancelado.',
  'Restore failed and safety copy is missing.':
    'O restore falhou e não havia cópia de segurança para reverter.',
  'Backup file not found.': 'Arquivo de backup não encontrado.',
  'SQLite directory is not available on this platform.':
    'Armazenamento SQLite indisponível neste dispositivo.',
  'Restore failed.': 'Falha ao restaurar o backup.',
}

function toRestoreNoticeMessage(error: unknown): string {
  if (!(error instanceof Error) || error.message.trim().length === 0) {
    return FALLBACK_RESTORE_NOTICE
  }

  const mappedMessage = RESTORE_NOTICE_MESSAGES[error.message]

  if (mappedMessage == null) {
    return FALLBACK_RESTORE_NOTICE
  }

  return mappedMessage
}
