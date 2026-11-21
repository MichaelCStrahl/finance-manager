import { formatYearMonthLabel } from '@/src/shared/utils/format-year-month-label'

describe('formatYearMonthLabel', () => {
  it('should format YYYY-MM as Portuguese month label', () => {
    expect(formatYearMonthLabel('2026-07')).toBe('Julho 2026')
  })

  it('should format January correctly', () => {
    expect(formatYearMonthLabel('2026-01')).toBe('Janeiro 2026')
  })
})
