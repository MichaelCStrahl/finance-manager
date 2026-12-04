import type { OccurrenceAmountOverrides } from '@/src/domain/build-installment-schedule'

export function serializeOccurrenceAmountOverrides(
  overrides: OccurrenceAmountOverrides | null | undefined,
): string | null {
  if (overrides == null) {
    return null
  }

  if (Object.keys(overrides).length === 0) {
    return null
  }

  return JSON.stringify(overrides)
}
