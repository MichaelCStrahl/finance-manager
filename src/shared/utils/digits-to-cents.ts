/**
 * Parses digits-only input as a cents amount.
 * Example: "150050" → 150050 (R$ 1.500,50)
 */
export function digitsToCents(digits: string): number {
  const cleaned = digits.replace(/\D/g, '')

  if (!cleaned) {
    return 0
  }

  return Number.parseInt(cleaned, 10)
}
