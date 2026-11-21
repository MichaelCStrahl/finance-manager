import { shouldDismissSheet } from '@/src/shared/components/app-bottom-sheet/helpers/should-dismiss-sheet'

describe('shouldDismissSheet', () => {
  it('should dismiss when translation passes the distance threshold', () => {
    expect(
      shouldDismissSheet({
        translationY: 100,
        velocityY: 0,
      }),
    ).toBe(true)
  })

  it('should not dismiss for a short drag without enough velocity', () => {
    expect(
      shouldDismissSheet({
        translationY: 40,
        velocityY: 0.2,
      }),
    ).toBe(false)
  })

  it('should dismiss for a fast downward fling after a small drag', () => {
    expect(
      shouldDismissSheet({
        translationY: 30,
        velocityY: 1.5,
      }),
    ).toBe(true)
  })

  it('should not dismiss for a fast fling with almost no movement', () => {
    expect(
      shouldDismissSheet({
        translationY: 10,
        velocityY: 2,
      }),
    ).toBe(false)
  })

  it('should not dismiss when dragging upward', () => {
    expect(
      shouldDismissSheet({
        translationY: -40,
        velocityY: -2,
      }),
    ).toBe(false)
  })
})
