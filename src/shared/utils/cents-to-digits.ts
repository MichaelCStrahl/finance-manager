/** Converts cents to a digits-only string for field editing. */
export function centsToDigits(cents: number): string {
  if (!Number.isFinite(cents) || cents <= 0) {
    return ''
  }

  return String(Math.trunc(cents))
}
