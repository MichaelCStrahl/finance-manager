/**
 * Escapes a CSV cell (RFC 4180) and prefixes formula-like values.
 */
export function escapeCsvCell(value: string): string {
  let cell = value

  if (
    cell.startsWith('=') ||
    cell.startsWith('+') ||
    cell.startsWith('-') ||
    cell.startsWith('@')
  ) {
    cell = `'${cell}`
  }

  const needsQuotes =
    cell.includes('"') ||
    cell.includes(',') ||
    cell.includes('\n') ||
    cell.includes('\r')

  if (!needsQuotes) {
    return cell
  }

  return `"${cell.replaceAll('"', '""')}"`
}
