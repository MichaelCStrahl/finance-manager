import { isLikelySqliteBackupFileName } from '@/src/shared/utils/is-likely-sqlite-backup-file-name'

describe('isLikelySqliteBackupFileName', () => {
  it('accepts common sqlite extensions', () => {
    expect(isLikelySqliteBackupFileName('finance-manager.db')).toBe(true)
    expect(isLikelySqliteBackupFileName('copy.SQLITE')).toBe(true)
  })

  it('accepts finance-manager names without extension', () => {
    expect(isLikelySqliteBackupFileName('finance-manager-2026-03-07')).toBe(
      true,
    )
  })

  it('rejects unrelated files', () => {
    expect(isLikelySqliteBackupFileName('export.csv')).toBe(false)
    expect(isLikelySqliteBackupFileName('photo.jpg')).toBe(false)
  })
})
