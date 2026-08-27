import { recurrenceMonthsSchema } from '@/src/shared/validation/recurrence-months-schema'

describe('recurrenceMonthsSchema', () => {
  it('should accept a positive integer', () => {
    expect(recurrenceMonthsSchema.parse(3)).toBe(3)
  })

  it('should accept null', () => {
    expect(recurrenceMonthsSchema.parse(null)).toBeNull()
  })

  it('should reject zero', () => {
    expect(recurrenceMonthsSchema.safeParse(0).success).toBe(false)
  })
})
