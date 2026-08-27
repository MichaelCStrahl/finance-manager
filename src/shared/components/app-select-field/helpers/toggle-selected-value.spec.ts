import { toggleSelectedValue } from '@/src/shared/components/app-select-field/helpers/toggle-selected-value'

describe('toggleSelectedValue', () => {
  it('should add a value that is not selected yet', () => {
    expect(toggleSelectedValue(['food'], 'health')).toEqual(['food', 'health'])
  })

  it('should remove a value that is already selected', () => {
    expect(toggleSelectedValue(['food', 'health'], 'food')).toEqual(['health'])
  })
})
