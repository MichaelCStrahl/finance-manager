import { z } from 'zod'

import { withRecurrenceRules } from '@/src/shared/validation/with-recurrence-rules'
import { recurrenceTypeSchema } from '@/src/shared/validation/recurrence-type-schema'
import { recurrenceMonthsSchema } from '@/src/shared/validation/recurrence-months-schema'

const schema = withRecurrenceRules(
  z.object({
    recurrenceType: recurrenceTypeSchema,
    recurrenceMonths: recurrenceMonthsSchema,
  }),
)

describe('withRecurrenceRules', () => {
  it('should require months when recurrence is fixed', () => {
    expect(
      schema.safeParse({
        recurrenceType: 'fixed',
        recurrenceMonths: null,
      }).success,
    ).toBe(false)
  })

  it('should accept fixed recurrence with months', () => {
    expect(
      schema.safeParse({
        recurrenceType: 'fixed',
        recurrenceMonths: 3,
      }).success,
    ).toBe(true)
  })

  it('should reject months when recurrence is not fixed', () => {
    expect(
      schema.safeParse({
        recurrenceType: 'indefinite',
        recurrenceMonths: 3,
      }).success,
    ).toBe(false)
  })
})
