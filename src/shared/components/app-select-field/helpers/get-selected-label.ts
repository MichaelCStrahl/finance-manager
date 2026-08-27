export function getSelectedLabel(labels: string[]): string | undefined {
  if (labels.length === 0) {
    return undefined
  }

  return labels.join(', ')
}
