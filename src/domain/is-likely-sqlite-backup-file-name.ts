/**
 * Android often has no MIME for .db files — we accept common SQLite extensions
 * (and bare names like finance-manager) after an any-type document pick.
 */
export function isLikelySqliteBackupFileName(fileName: string): boolean {
  const normalized = fileName.trim().toLowerCase()

  if (normalized.length === 0) {
    return false
  }

  // App CSV exports also contain "finance-manager" in the file name.
  if (normalized.endsWith('.csv')) {
    return false
  }

  if (
    normalized.endsWith('.db') ||
    normalized.endsWith('.sqlite') ||
    normalized.endsWith('.sqlite3') ||
    normalized.endsWith('.db3')
  ) {
    return true
  }

  // Share sheet / Downloads sometimes strips the extension.
  if (normalized.includes('finance-manager')) {
    return true
  }

  return false
}
