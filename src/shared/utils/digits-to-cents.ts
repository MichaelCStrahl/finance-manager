const MAX_CENTS_DIGITS = 12

/**
 * Parses digits-only input as a cents amount.
 * Example: "150050" → 150050 (R$ 1.500,50)
 */
export function digitsToCents(digits: string): number {
  const cleaned = digits.replace(/\D/g, '').slice(0, MAX_CENTS_DIGITS)

  if (!cleaned) {
    return 0
  }

  return Number.parseInt(cleaned, 10)
}
