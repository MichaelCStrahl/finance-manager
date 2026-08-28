/** Extra space below the last field so scrollToEnd can lift it above the keyboard. */
export const KEYBOARD_FIELD_SCROLL_PADDING_CREATE = 220

/**
 * Edit mode has an extra footer button, so less scroll padding keeps the
 * focused field from jumping too high.
 */
export const KEYBOARD_FIELD_SCROLL_PADDING_EDIT = 155

export const FIELD_PADDING_BOTTOM = 8

export function getKeyboardFieldScrollPadding(hasDeleteAction: boolean): number {
  if (hasDeleteAction) {
    return KEYBOARD_FIELD_SCROLL_PADDING_EDIT
  }

  return KEYBOARD_FIELD_SCROLL_PADDING_CREATE
}
