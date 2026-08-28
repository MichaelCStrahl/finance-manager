/** Converts an empty select id to null for uncontrolled-empty UI state. */
export function emptyIdToNull(value: string): string | null {
  if (value === '') {
    return null
  }

  return value
}
