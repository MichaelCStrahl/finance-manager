import { amountCentsSchema } from '@/src/shared/validation/amount-cents-schema'

describe('amountCentsSchema', () => {
  it('should accept a positive integer', () => {
    expect(amountCentsSchema.parse(350_000)).toBe(350_000)
  })

  it('should reject zero', () => {
    expect(amountCentsSchema.safeParse(0).success).toBe(false)
  })

  it('should reject a decimal', () => {
    expect(amountCentsSchema.safeParse(10.5).success).toBe(false)
  })
})
