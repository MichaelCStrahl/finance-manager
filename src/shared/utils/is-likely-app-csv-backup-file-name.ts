/**
 * Detects CSV backups produced (or intended) for this app after an any-type pick.
 */
export function isLikelyAppCsvBackupFileName(fileName: string): boolean {
  const normalized = fileName.trim().toLowerCase()

  if (normalized.length === 0) {
    return false
  }

  return normalized.endsWith('.csv')
}
