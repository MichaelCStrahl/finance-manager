import { getSelectedLabel } from '@/src/shared/components/app-select-field/helpers/get-selected-label'

describe('getSelectedLabel', () => {
  it('should return undefined when nothing is selected', () => {
    expect(getSelectedLabel([])).toBeUndefined()
  })

  it('should join selected labels', () => {
    expect(getSelectedLabel(['Alimentação', 'Saúde'])).toBe(
      'Alimentação, Saúde',
    )
  })
})
