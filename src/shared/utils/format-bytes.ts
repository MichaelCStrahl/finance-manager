/**
 * Formats a byte size for UI (pt-BR decimal style with unit).
 */
export function formatBytes(sizeBytes: number): string {
  if (sizeBytes < 1024) {
    return `${sizeBytes} B`
  }

  const kib = sizeBytes / 1024

  if (kib < 1024) {
    return `${kib.toFixed(1).replace('.', ',')} KB`
  }

  const mib = kib / 1024

  return `${mib.toFixed(1).replace('.', ',')} MB`
}
