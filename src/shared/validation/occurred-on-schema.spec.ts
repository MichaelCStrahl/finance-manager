import { occurredOnSchema } from '@/src/shared/validation/occurred-on-schema'

describe('occurredOnSchema', () => {
  it('should accept an ISO date', () => {
    expect(occurredOnSchema.parse('2026-08-26')).toBe('2026-08-26')
  })

  it('should reject a display date', () => {
    expect(occurredOnSchema.safeParse('26/08/2026').success).toBe(false)
  })
})
