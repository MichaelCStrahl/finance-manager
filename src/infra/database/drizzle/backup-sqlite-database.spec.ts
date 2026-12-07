import { getDatabaseBackupName } from '@/src/infra/database/drizzle/backup-sqlite-database'

describe('getDatabaseBackupName', () => {
  it('inserts .bak before the .db extension', () => {
    expect(getDatabaseBackupName('finance-manager.db')).toBe(
      'finance-manager.bak.db',
    )
  })

  it('appends .bak when there is no .db suffix', () => {
    expect(getDatabaseBackupName('finance-manager')).toBe(
      'finance-manager.bak',
    )
  })
})
