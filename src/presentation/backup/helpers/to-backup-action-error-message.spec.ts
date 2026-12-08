import { toBackupActionErrorMessage } from '@/src/presentation/backup/helpers/to-backup-action-error-message'

describe('toBackupActionErrorMessage', () => {
  it('maps known domain errors to pt-BR copy', () => {
    expect(toBackupActionErrorMessage(new Error('Backup file not found.'))).toBe(
      'Arquivo de backup não encontrado.',
    )
  })

  it('returns a generic message for unknown errors', () => {
    expect(toBackupActionErrorMessage(new Error('boom'))).toBe(
      'Não foi possível concluir a operação de backup.',
    )
  })
})
