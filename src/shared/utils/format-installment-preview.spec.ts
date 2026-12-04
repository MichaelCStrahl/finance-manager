import { formatInstallmentPreview } from '@/src/shared/utils/format-installment-preview'

const normalizeCurrency = (value: string): string => {
  return value.replace(/\u00a0/g, ' ')
}

describe('formatInstallmentPreview', () => {
  it('should return null when there are fewer than 2 parcels', () => {
    expect(
      formatInstallmentPreview([{ index: 0, yearMonth: '2026-07', amountCents: 100 }]),
    ).toBeNull()
  })

  it('should format equal installments with the sum', () => {
    expect(
      normalizeCurrency(
        formatInstallmentPreview([
          { index: 0, yearMonth: '2026-07', amountCents: 3000 },
          { index: 1, yearMonth: '2026-08', amountCents: 3000 },
          { index: 2, yearMonth: '2026-09', amountCents: 3000 },
        ])!,
      ),
    ).toBe('3× de R$ 30,00 · Soma R$ 90,00')
  })

  it('should mention the last installment and the live sum', () => {
    expect(
      normalizeCurrency(
        formatInstallmentPreview([
          { index: 0, yearMonth: '2026-07', amountCents: 3333 },
          { index: 1, yearMonth: '2026-08', amountCents: 3333 },
          { index: 2, yearMonth: '2026-09', amountCents: 3334 },
        ])!,
      ),
    ).toBe('3× de R$ 33,33 (última R$ 33,34) · Soma R$ 100,00')
  })

  it('should update the sum when a parcel diverges', () => {
    expect(
      normalizeCurrency(
        formatInstallmentPreview([
          { index: 0, yearMonth: '2026-07', amountCents: 3333 },
          { index: 1, yearMonth: '2026-08', amountCents: 3400 },
          { index: 2, yearMonth: '2026-09', amountCents: 3334 },
        ])!,
      ),
    ).toBe('3× de R$ 33,33 (última R$ 33,34) · Soma R$ 100,67')
  })
})
