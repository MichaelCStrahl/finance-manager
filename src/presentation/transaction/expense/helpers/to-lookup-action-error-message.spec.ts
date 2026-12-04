import { toLookupActionErrorMessage } from '@/src/presentation/transaction/expense/helpers/to-lookup-action-error-message'

describe('toLookupActionErrorMessage', () => {
  it('should map known domain errors to pt-BR messages', () => {
    expect(
      toLookupActionErrorMessage(
        new Error('Category is in use and cannot be deleted.'),
        'fallback',
      ),
    ).toBe('Categoria em uso.')

    expect(
      toLookupActionErrorMessage(
        new Error('Tag name already exists.'),
        'fallback',
      ),
    ).toBe('Já existe uma etiqueta com esse nome.')
  })

  it('should return the fallback for unknown errors', () => {
    expect(
      toLookupActionErrorMessage(new Error('Something else.'), 'fallback'),
    ).toBe('fallback')
  })

  it('should return the fallback when the value is not an Error', () => {
    expect(toLookupActionErrorMessage('not-an-error', 'fallback')).toBe(
      'fallback',
    )
  })
})
