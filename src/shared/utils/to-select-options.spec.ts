import { toSelectOptions } from '@/src/shared/utils/to-select-options'

describe('toSelectOptions', () => {
  it('should map id and name to select options', () => {
    const options = toSelectOptions([
      { id: 'category-1', name: 'Custos pessoais', isSystem: true },
      { id: 'category-2', name: 'Custom', isSystem: false },
    ])

    expect(options).toEqual([
      {
        value: 'category-1',
        label: 'Custos pessoais',
        canDelete: false,
      },
      {
        value: 'category-2',
        label: 'Custom',
        canDelete: true,
      },
    ])
  })

  it('should allow deleting system items when configured', () => {
    const options = toSelectOptions(
      [{ id: 'pm-1', name: 'PIX', isSystem: true }],
      { deleteSystemItems: true },
    )

    expect(options).toEqual([
      {
        value: 'pm-1',
        label: 'PIX',
        canDelete: true,
      },
    ])
  })
})
