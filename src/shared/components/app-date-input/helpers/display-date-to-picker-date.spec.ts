import { displayDateToPickerDate } from '@/src/shared/components/app-date-input/helpers/display-date-to-picker-date'

describe('displayDateToPickerDate', () => {
  it('should parse a complete masked date into a local Date', () => {
    const parsed = displayDateToPickerDate('26/08/2026')

    expect(parsed.getFullYear()).toBe(2026)
    expect(parsed.getMonth()).toBe(7)
    expect(parsed.getDate()).toBe(26)
  })

  it('should return the fallback when the date is incomplete', () => {
    const fallback = new Date(2026, 0, 15)
    const parsed = displayDateToPickerDate('26/08', fallback)

    expect(parsed).toBe(fallback)
  })

  it('should return the fallback when the calendar date is invalid', () => {
    const fallback = new Date(2026, 0, 15)
    const parsed = displayDateToPickerDate('31/02/2026', fallback)

    expect(parsed).toBe(fallback)
  })
})
