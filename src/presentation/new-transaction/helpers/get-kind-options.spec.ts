import { getKindOptions } from '@/src/presentation/new-transaction/helpers/get-kind-options'

describe('getKindOptions', () => {
  it('should return income and expense options', () => {
    expect(getKindOptions()).toEqual([
      { value: 'income', label: 'Receita' },
      { value: 'expense', label: 'Despesa' },
    ])
  })
})
