export type BackupListItem = {
  id: string
  type: UserBackupType
  typeLabel: string
  createdAtLabel: string
  sizeLabel: string
  status: UserBackupStatus
  statusLabel: string
  canShare: boolean
  canRestore: boolean
}
