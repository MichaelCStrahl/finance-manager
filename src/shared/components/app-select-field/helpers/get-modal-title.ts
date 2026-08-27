const DEFAULT_MODAL_TITLE = 'Selecionar'

export function getModalTitle(title?: string, label?: string): string {
  if (title) {
    return title
  }

  if (label) {
    return label
  }

  return DEFAULT_MODAL_TITLE
}
