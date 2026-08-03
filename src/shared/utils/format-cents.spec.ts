import { formatCents } from '@/src/shared/utils/format-cents'

const normalizeCurrency = (value: string): string => {
  return value.replace(/\u00a0/g, ' ')
}

describe('formatCents', () => {
  it('should format positive cents as BRL', () => {
    expect(normalizeCurrency(formatCents(150050))).toBe('R$ 1.500,50')
  })

  it('should format zero cents as BRL', () => {
    expect(normalizeCurrency(formatCents(0))).toBe('R$ 0,00')
  })

  it('should format negative cents as BRL', () => {
    expect(normalizeCurrency(formatCents(-2500))).toBe('-R$ 25,00')
  })

  it('should keep two decimal places for whole reais', () => {
    expect(normalizeCurrency(formatCents(10000))).toBe('R$ 100,00')
  })
})
