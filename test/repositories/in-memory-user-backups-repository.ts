import { UserBackupsRepository } from '@/src/application/repositories/user-backups-repository'

export class InMemoryUserBackupsRepository implements UserBackupsRepository {
  public items: UserBackup[] = []

  async create(data: CreateUserBackupData): Promise<UserBackup> {
    const backup: UserBackup = {
      id: data.id ?? crypto.randomUUID(),
      type: data.type,
      createdAt: data.createdAt ?? new Date().toISOString(),
      fileName: data.fileName,
      relativePath: data.relativePath,
      sizeBytes: data.sizeBytes,
      appVersion: data.appVersion,
      status: data.status,
    }

    this.items.push(backup)

    return backup
  }

  async update(id: string, data: UpdateUserBackupData): Promise<UserBackup> {
    const index = this.items.findIndex((item) => item.id === id)

    if (index < 0) {
      throw new Error('User backup not found.')
    }

    const current = this.items[index]

    const updated: UserBackup = {
      ...current,
      status: data.status !== undefined ? data.status : current.status,
      sizeBytes:
        data.sizeBytes !== undefined ? data.sizeBytes : current.sizeBytes,
      fileName: data.fileName !== undefined ? data.fileName : current.fileName,
      relativePath:
        data.relativePath !== undefined
          ? data.relativePath
          : current.relativePath,
    }

    this.items[index] = updated

    return updated
  }

  async findById(id: string): Promise<UserBackup | null> {
    return this.items.find((item) => item.id === id) ?? null
  }

  async listNewestFirst(): Promise<UserBackup[]> {
    return [...this.items].sort((left, right) =>
      right.createdAt.localeCompare(left.createdAt),
    )
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id)

    if (index < 0) {
      throw new Error('User backup not found.')
    }

    this.items.splice(index, 1)
  }
}
