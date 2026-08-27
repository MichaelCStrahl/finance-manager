import { getModalTitle } from '@/src/shared/components/app-select-field/helpers/get-modal-title'

describe('getModalTitle', () => {
  it('should prefer the explicit title', () => {
    expect(getModalTitle('Tags', 'Etiquetas')).toBe('Tags')
  })

  it('should fall back to the field label', () => {
    expect(getModalTitle(undefined, 'Categoria')).toBe('Categoria')
  })

  it('should fall back to Selecionar', () => {
    expect(getModalTitle()).toBe('Selecionar')
  })
})
