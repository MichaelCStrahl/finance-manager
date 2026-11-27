import { firstBusinessDayOfMonth } from '@/src/shared/utils/first-business-day-of-month'

describe('firstBusinessDayOfMonth', () => {
  it('should return day 1 when the month starts on a weekday', () => {
    // 2026-07-01 is Wednesday
    expect(firstBusinessDayOfMonth('2026-07')).toBe('2026-07-01')
  })

  it('should return day 3 when the month starts on a Saturday', () => {
    // 2026-08-01 is Saturday
    expect(firstBusinessDayOfMonth('2026-08')).toBe('2026-08-03')
  })

  it('should return day 2 when the month starts on a Sunday', () => {
    // 2026-11-01 is Sunday
    expect(firstBusinessDayOfMonth('2026-11')).toBe('2026-11-02')
  })
})
