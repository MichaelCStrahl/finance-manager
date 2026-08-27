import { parseRecurrenceMonths } from '@/src/shared/utils/parse-recurrence-months'

describe('parseRecurrenceMonths', () => {
  it('should return null for an empty value', () => {
    expect(parseRecurrenceMonths('')).toBeNull()
  })

  it('should parse digits into a number', () => {
    expect(parseRecurrenceMonths('12')).toBe(12)
  })

  it('should ignore non-digit characters', () => {
    expect(parseRecurrenceMonths('3 meses')).toBe(3)
  })
})
