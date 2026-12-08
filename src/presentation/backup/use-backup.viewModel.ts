import { useEffect, useState } from 'react'

import { useDependencies } from '@/src/infra/dependencies'
import { toBackupListItems } from '@/src/presentation/backup/backup.mapper'
import type { BackupListItem } from '@/src/presentation/backup/backup.types'
import { buildBackupCreatedAlert } from '@/src/presentation/backup/helpers/build-backup-created-alert'
import { buildConfirmDeleteUserBackupAlert } from '@/src/presentation/backup/helpers/build-confirm-delete-user-backup-alert'
import { buildConfirmImportBackupAlert } from '@/src/presentation/backup/helpers/build-confirm-import-backup-alert'
import { buildConfirmRestoreBackupAlert } from '@/src/presentation/backup/helpers/build-confirm-restore-backup-alert'
import { toBackupActionErrorMessage } from '@/src/presentation/backup/helpers/to-backup-action-error-message'

export type BackupDialogState = {
  title: string
  message: string
  confirmLabel: string
  cancelLabel?: string
  confirmDestructive?: boolean
  onConfirm: () => void
}

export type BackupViewModel = {
  items: BackupListItem[]
  isLoading: boolean
  isExportingCsv: boolean
  isExportingSqlite: boolean
  isImporting: boolean
  isRestoring: boolean
  errorMessage: string | null
  dialog: BackupDialogState | null
  onExportCsv: () => void
  onExportSqlite: () => void
  onShareBackup: (backupId: string) => void
  onRestoreBackup: (backupId: string) => void
  onDeleteBackup: (backupId: string) => void
  onImportFromDevice: () => void
  onDismissError: () => void
  onDismissDialog: () => void
}

export const useBackupViewModel = (): BackupViewModel => {
  const { useCases } = useDependencies()
  const [items, setItems] = useState<BackupListItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isExportingCsv, setIsExportingCsv] = useState(false)
  const [isExportingSqlite, setIsExportingSqlite] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const [isRestoring, setIsRestoring] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [dialog, setDialog] = useState<BackupDialogState | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setIsLoading(true)

      try {
        const response = await useCases.listUserBackups.execute()

        if (cancelled) {
          return
        }

        setItems(toBackupListItems(response.backups))
      } catch (error) {
        if (cancelled) {
          return
        }

        setErrorMessage(toBackupActionErrorMessage(error))
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [reloadToken, useCases])

  const refreshList = () => {
    setReloadToken((current) => current + 1)
  }

  const onDismissDialog = () => {
    setDialog(null)
  }

  const showCreatedDialog = (type: UserBackupType) => {
    const alertConfig = buildBackupCreatedAlert(type)

    setDialog({
      title: alertConfig.title,
      message: alertConfig.message,
      confirmLabel: alertConfig.confirmLabel,
      onConfirm: () => setDialog(null),
    })
  }

  const onExportCsv = () => {
    void (async () => {
      setIsExportingCsv(true)
      setErrorMessage(null)

      try {
        await useCases.createCsvBackup.execute()
        showCreatedDialog('csv')
        refreshList()
      } catch (error) {
        setErrorMessage(toBackupActionErrorMessage(error))
        refreshList()
      } finally {
        setIsExportingCsv(false)
      }
    })()
  }

  const onExportSqlite = () => {
    void (async () => {
      setIsExportingSqlite(true)
      setErrorMessage(null)

      try {
        await useCases.createSqliteBackup.execute()
        showCreatedDialog('sqlite')
        refreshList()
      } catch (error) {
        setErrorMessage(toBackupActionErrorMessage(error))
        refreshList()
      } finally {
        setIsExportingSqlite(false)
      }
    })()
  }

  const onShareBackup = (backupId: string) => {
    void (async () => {
      try {
        await useCases.shareUserBackup.execute({ backupId })
      } catch (error) {
        setErrorMessage(toBackupActionErrorMessage(error))
        refreshList()
      }
    })()
  }

  const onRestoreBackup = (backupId: string) => {
    const alertConfig = buildConfirmRestoreBackupAlert()

    setDialog({
      title: alertConfig.title,
      message: alertConfig.message,
      cancelLabel: alertConfig.cancelLabel,
      confirmLabel: alertConfig.confirmLabel,
      confirmDestructive: true,
      onConfirm: () => {
        setDialog(null)

        void (async () => {
          setIsRestoring(true)
          setErrorMessage(null)

          try {
            await useCases.restoreSqliteBackup.execute({
              source: 'catalog',
              backupId,
            })
          } catch (error) {
            setErrorMessage(toBackupActionErrorMessage(error))
          } finally {
            setIsRestoring(false)
          }
        })()
      },
    })
  }

  const onDeleteBackup = (backupId: string) => {
    const alertConfig = buildConfirmDeleteUserBackupAlert()

    setDialog({
      title: alertConfig.title,
      message: alertConfig.message,
      cancelLabel: alertConfig.cancelLabel,
      confirmLabel: alertConfig.confirmLabel,
      confirmDestructive: true,
      onConfirm: () => {
        setDialog(null)

        void (async () => {
          try {
            await useCases.deleteUserBackup.execute({ backupId })
            refreshList()
          } catch (error) {
            setErrorMessage(toBackupActionErrorMessage(error))
          }
        })()
      },
    })
  }

  const onImportFromDevice = () => {
    const alertConfig = buildConfirmImportBackupAlert()

    setDialog({
      title: alertConfig.title,
      message: alertConfig.message,
      cancelLabel: alertConfig.cancelLabel,
      confirmLabel: alertConfig.confirmLabel,
      confirmDestructive: true,
      onConfirm: () => {
        setDialog(null)

        void (async () => {
          setIsImporting(true)
          setErrorMessage(null)

          try {
            const result = await useCases.importBackupFromDevice.execute()

            if (result.outcome === 'cancelled') {
              return
            }
          } catch (error) {
            setErrorMessage(toBackupActionErrorMessage(error))
          } finally {
            setIsImporting(false)
          }
        })()
      },
    })
  }

  const onDismissError = () => {
    setErrorMessage(null)
  }

  return {
    items,
    isLoading,
    isExportingCsv,
    isExportingSqlite,
    isImporting,
    isRestoring,
    errorMessage,
    dialog,
    onExportCsv,
    onExportSqlite,
    onShareBackup,
    onRestoreBackup,
    onDeleteBackup,
    onImportFromDevice,
    onDismissError,
    onDismissDialog,
  }
}
