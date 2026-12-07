import { isLikelyAppCsvBackupFileName } from '@/src/shared/utils/is-likely-app-csv-backup-file-name'

describe('isLikelyAppCsvBackupFileName', () => {
  it('accepts csv extensions', () => {
    expect(isLikelyAppCsvBackupFileName('export.csv')).toBe(true)
    expect(isLikelyAppCsvBackupFileName('Backup.CSV')).toBe(true)
  })

  it('rejects non-csv names', () => {
    expect(isLikelyAppCsvBackupFileName('finance-manager.db')).toBe(false)
    expect(isLikelyAppCsvBackupFileName('notes.txt')).toBe(false)
  })
})
