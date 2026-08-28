import { pickerDateToDisplayDate } from '@/src/shared/components/app-date-input/helpers/picker-date-to-display-date'

describe('pickerDateToDisplayDate', () => {
  it('should format a Date as dd/MM/yyyy', () => {
    expect(pickerDateToDisplayDate(new Date(2026, 7, 26))).toBe('26/08/2026')
  })
})
