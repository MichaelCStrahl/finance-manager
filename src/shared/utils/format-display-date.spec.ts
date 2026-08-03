import { formatDisplayDate } from '@/src/shared/utils/format-display-date'

describe('formatDisplayDate', () => {
  it('should format ISO date as dd/MM/yyyy', () => {
    expect(formatDisplayDate('2026-08-03')).toBe('03/08/2026')
  })

  it('should format first day of the month', () => {
    expect(formatDisplayDate('2026-01-01')).toBe('01/01/2026')
  })
})
