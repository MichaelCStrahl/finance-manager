export interface UserBackupsRepository {
  create(data: CreateUserBackupData): Promise<UserBackup>
  update(id: string, data: UpdateUserBackupData): Promise<UserBackup>
  findById(id: string): Promise<UserBackup | null>
  listNewestFirst(): Promise<UserBackup[]>
  delete(id: string): Promise<void>
}
