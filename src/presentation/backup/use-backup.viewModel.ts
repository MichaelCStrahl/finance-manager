import { useEffect, useState } from 'react'
import { Alert } from 'react-native'

import { useDependencies } from '@/src/infra/dependencies'
import { toBackupListItems } from '@/src/presentation/backup/backup.mapper'
import type { BackupListItem } from '@/src/presentation/backup/backup.types'
import { buildBackupCreatedAlert } from '@/src/presentation/backup/helpers/build-backup-created-alert'
import { buildConfirmDeleteUserBackupAlert } from '@/src/presentation/backup/helpers/build-confirm-delete-user-backup-alert'
import { buildConfirmImportBackupAlert } from '@/src/presentation/backup/helpers/build-confirm-import-backup-alert'
import { buildConfirmRestoreBackupAlert } from '@/src/presentation/backup/helpers/build-confirm-restore-backup-alert'
import { toBackupActionErrorMessage } from '@/src/presentation/backup/helpers/to-backup-action-error-message'

// TODO: replace React Native Alert with an in-app modal/dialog for confirmations
// and success feedback (shared confirmation UI).

export type BackupViewModel = {
  items: BackupListItem[]
  isLoading: boolean
  isExportingCsv: boolean
  isExportingSqlite: boolean
  isImporting: boolean
  isRestoring: boolean
  errorMessage: string | null
  onExportCsv: () => void
  onExportSqlite: () => void
  onShareBackup: (backupId: string) => void
  onRestoreBackup: (backupId: string) => void
  onDeleteBackup: (backupId: string) => void
  onImportFromDevice: () => void
  onDismissError: () => void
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

  const notifyBackupCreated = (type: UserBackupType) => {
    const alertConfig = buildBackupCreatedAlert(type)

    // TODO: replace Alert with in-app modal/dialog.
    Alert.alert(alertConfig.title, alertConfig.message, [
      { text: alertConfig.confirmLabel },
    ])
  }

  const onExportCsv = () => {
    void (async () => {
      setIsExportingCsv(true)
      setErrorMessage(null)

      try {
        await useCases.createCsvBackup.execute()
        notifyBackupCreated('csv')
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
        notifyBackupCreated('sqlite')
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

    // TODO: replace Alert with in-app modal/dialog.
    Alert.alert(alertConfig.title, alertConfig.message, [
      { text: alertConfig.cancelLabel, style: 'cancel' },
      {
        text: alertConfig.confirmLabel,
        style: 'destructive',
        onPress: () => {
          void (async () => {
            setIsRestoring(true)
            setErrorMessage(null)

            try {
              await useCases.restoreSqliteBackup.execute({
                source: 'catalog',
                backupId,
              })
              // Successful restore reloads the app session (new DI tree).
            } catch (error) {
              setErrorMessage(toBackupActionErrorMessage(error))
            } finally {
              setIsRestoring(false)
            }
          })()
        },
      },
    ])
  }

  const onDeleteBackup = (backupId: string) => {
    const alertConfig = buildConfirmDeleteUserBackupAlert()

    // TODO: replace Alert with in-app modal/dialog.
    Alert.alert(alertConfig.title, alertConfig.message, [
      { text: alertConfig.cancelLabel, style: 'cancel' },
      {
        text: alertConfig.confirmLabel,
        style: 'destructive',
        onPress: () => {
          void (async () => {
            try {
              await useCases.deleteUserBackup.execute({ backupId })
              refreshList()
            } catch (error) {
              setErrorMessage(toBackupActionErrorMessage(error))
            }
          })()
        },
      },
    ])
  }

  const onImportFromDevice = () => {
    const alertConfig = buildConfirmImportBackupAlert()

    // TODO: replace Alert with in-app modal/dialog.
    Alert.alert(alertConfig.title, alertConfig.message, [
      { text: alertConfig.cancelLabel, style: 'cancel' },
      {
        text: alertConfig.confirmLabel,
        style: 'destructive',
        onPress: () => {
          void (async () => {
            setIsImporting(true)
            setErrorMessage(null)

            try {
              const result = await useCases.importBackupFromDevice.execute()

              if (result.outcome === 'cancelled') {
                return
              }

              // Successful sqlite import reloads the app session (new DI tree).
            } catch (error) {
              setErrorMessage(toBackupActionErrorMessage(error))
            } finally {
              setIsImporting(false)
            }
          })()
        },
      },
    ])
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
    onExportCsv,
    onExportSqlite,
    onShareBackup,
    onRestoreBackup,
    onDeleteBackup,
    onImportFromDevice,
    onDismissError,
  }
}
