import { recurrenceTypeSchema } from '@/src/shared/validation/recurrence-type-schema'

describe('recurrenceTypeSchema', () => {
  it('should accept once, fixed and indefinite', () => {
    expect(recurrenceTypeSchema.parse('once')).toBe('once')
    expect(recurrenceTypeSchema.parse('fixed')).toBe('fixed')
    expect(recurrenceTypeSchema.parse('indefinite')).toBe('indefinite')
  })

  it('should reject an unknown recurrence type', () => {
    expect(recurrenceTypeSchema.safeParse('weekly').success).toBe(false)
  })
})
