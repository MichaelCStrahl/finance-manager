import { shiftYearMonth } from '@/src/shared/utils/shift-year-month'

describe('shiftYearMonth', () => {
  it('should move forward by one month', () => {
    expect(shiftYearMonth('2026-07', 1)).toBe('2026-08')
  })

  it('should move backward by one month', () => {
    expect(shiftYearMonth('2026-07', -1)).toBe('2026-06')
  })

  it('should cross year boundaries forward', () => {
    expect(shiftYearMonth('2026-12', 1)).toBe('2027-01')
  })

  it('should cross year boundaries backward', () => {
    expect(shiftYearMonth('2026-01', -1)).toBe('2025-12')
  })
})
