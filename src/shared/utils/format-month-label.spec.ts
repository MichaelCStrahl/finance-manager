import { formatMonthLabel } from '@/src/shared/utils/format-month-label'

describe('formatMonthLabel', () => {
  it('should format month label in Portuguese with capitalized first letter', () => {
    expect(formatMonthLabel(new Date(2026, 6, 15))).toBe('Julho 2026')
  })

  it('should format January correctly', () => {
    expect(formatMonthLabel(new Date(2026, 0, 1))).toBe('Janeiro 2026')
  })
})
