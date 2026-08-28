import { runLookupAction } from '@/src/presentation/transaction/expense/helpers/run-lookup-action'

describe('runLookupAction', () => {
  it('should return the action result when it succeeds', async () => {
    await expect(runLookupAction(async () => 'ok', 'fallback')).resolves.toBe(
      'ok',
    )
  })

  it('should map known domain errors to pt-BR messages', async () => {
    await expect(
      runLookupAction(async () => {
        throw new Error('Category is in use and cannot be deleted.')
      }, 'fallback'),
    ).rejects.toThrow('Categoria em uso.')
  })
})
