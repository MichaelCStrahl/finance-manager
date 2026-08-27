import { toSelectOptions } from '@/src/shared/utils/to-select-options'

describe('toSelectOptions', () => {
  it('should map id and name to select options', () => {
    const options = toSelectOptions([
      { id: 'category-1', name: 'Custos pessoais' },
      { id: 'category-2', name: 'Custos fixos' },
    ])

    expect(options).toEqual([
      { value: 'category-1', label: 'Custos pessoais' },
      { value: 'category-2', label: 'Custos fixos' },
    ])
  })
})
