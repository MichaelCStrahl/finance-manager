export function parseRecurrenceMonths(value: string): number | null {
  const digits = value.replace(/\D/g, '')

  if (digits.length === 0) {
    return null
  }

  return Number.parseInt(digits, 10)
}
