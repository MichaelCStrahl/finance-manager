import type { OccurrenceAmountOverrides } from '@/src/domain/build-installment-schedule'

/**
 * Parses JSON text from SQLite into occurrence overrides.
 * Invalid / empty payloads become null.
 */
export function parseOccurrenceAmountOverrides(
  value: string | null | undefined,
): OccurrenceAmountOverrides | null {
  if (value == null || value.trim() === '') {
    return null
  }

  try {
    const parsed: unknown = JSON.parse(value)

    if (parsed == null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null
    }

    const overrides: OccurrenceAmountOverrides = {}

    for (const [yearMonth, amountCents] of Object.entries(parsed)) {
      if (typeof amountCents !== 'number' || !Number.isInteger(amountCents)) {
        continue
      }

      if (amountCents <= 0) {
        continue
      }

      overrides[yearMonth] = amountCents
    }

    if (Object.keys(overrides).length === 0) {
      return null
    }

    return overrides
  } catch {
    return null
  }
}
