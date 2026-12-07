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

  it('rejects unrelated files and app csv exports', () => {
    expect(isLikelySqliteBackupFileName('export.csv')).toBe(false)
    expect(
      isLikelySqliteBackupFileName('finance-manager-export-2026-01-01.csv'),
    ).toBe(false)
    expect(isLikelySqliteBackupFileName('photo.jpg')).toBe(false)
  })
})

