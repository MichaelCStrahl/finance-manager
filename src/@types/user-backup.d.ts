type UserBackupType = 'csv' | 'sqlite'

type UserBackupStatus = 'ready' | 'missing_file' | 'failed'

type UserBackup = {
  id: string
  type: UserBackupType
  createdAt: string
  fileName: string
  relativePath: string
  sizeBytes: number
  appVersion: string
  status: UserBackupStatus
}

type CreateUserBackupData = {
  id?: string
  type: UserBackupType
  createdAt?: string
  fileName: string
  relativePath: string
  sizeBytes: number
  appVersion: string
  status: UserBackupStatus
}

type UpdateUserBackupData = {
  status?: UserBackupStatus
  sizeBytes?: number
  fileName?: string
  relativePath?: string
}
