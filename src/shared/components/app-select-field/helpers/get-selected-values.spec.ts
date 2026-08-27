import { getSelectedValues } from '@/src/shared/components/app-select-field/helpers/get-selected-values'

describe('getSelectedValues', () => {
  it('should wrap a single selected value', () => {
    expect(
      getSelectedValues({
        options: [],
        value: 'rent',
        onChange: () => undefined,
      }),
    ).toEqual(['rent'])
  })

  it('should return an empty list when there is no single value', () => {
    expect(
      getSelectedValues({
        options: [],
        value: null,
        onChange: () => undefined,
      }),
    ).toEqual([])
  })

  it('should return the list as-is in multiple mode', () => {
    expect(
      getSelectedValues({
        multiple: true,
        options: [],
        value: ['food', 'health'],
        onChange: () => undefined,
      }),
    ).toEqual(['food', 'health'])
  })
})
