import { getRecurrenceOptions } from '@/src/shared/hooks/use-transaction-form-fields/helpers/get-recurrence-options'

describe('getRecurrenceOptions', () => {
  it('should return once, fixed and indefinite options', () => {
    expect(getRecurrenceOptions()).toEqual([
      { value: 'once', label: 'Pontual' },
      { value: 'fixed', label: 'Personalizado' },
      { value: 'indefinite', label: 'Indeterminada' },
    ])
  })
})
