/**
 * Overrides apply only to fixed recurrence.
 * Once / indefinite always persist as null.
 */
export function normalizeOccurrenceAmountOverrides(
  recurrenceType: RecurrenceType,
  overrides: OccurrenceAmountOverrides | null | undefined,
): OccurrenceAmountOverrides | null {
  if (recurrenceType !== 'fixed') {
    return null
  }

  if (overrides == null) {
    return null
  }

  return overrides
}
