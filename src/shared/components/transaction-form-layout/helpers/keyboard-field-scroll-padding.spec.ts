import {
  getKeyboardFieldScrollPadding,
  KEYBOARD_FIELD_SCROLL_PADDING_CREATE,
  KEYBOARD_FIELD_SCROLL_PADDING_EDIT,
} from '@/src/shared/components/transaction-form-layout/helpers/keyboard-field-scroll-padding'

describe('getKeyboardFieldScrollPadding', () => {
  it('should return the create padding when there is no delete action', () => {
    expect(getKeyboardFieldScrollPadding(false)).toBe(
      KEYBOARD_FIELD_SCROLL_PADDING_CREATE,
    )
  })

  it('should return the edit padding when there is a delete action', () => {
    expect(getKeyboardFieldScrollPadding(true)).toBe(
      KEYBOARD_FIELD_SCROLL_PADDING_EDIT,
    )
  })
})
