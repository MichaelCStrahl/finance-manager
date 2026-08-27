import { transactionNameSchema } from '@/src/shared/validation/transaction-name-schema'

describe('transactionNameSchema', () => {
  it('should accept a non-empty name', () => {
    expect(transactionNameSchema.parse('Salário')).toBe('Salário')
  })

  it('should trim the name', () => {
    expect(transactionNameSchema.parse('  Aluguel  ')).toBe('Aluguel')
  })

  it('should reject a blank name', () => {
    expect(transactionNameSchema.safeParse('   ').success).toBe(false)
  })
})
