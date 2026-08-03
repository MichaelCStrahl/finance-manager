import { currentYearMonth } from '@/src/shared/utils/current-year-month'

describe('currentYearMonth', () => {
  it('should format date as YYYY-MM', () => {
    expect(currentYearMonth(new Date(2026, 6, 15))).toBe('2026-07')
  })

  it('should pad single-digit months with zero', () => {
    expect(currentYearMonth(new Date(2026, 0, 1))).toBe('2026-01')
  })
})
