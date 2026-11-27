const SWIPE_MIN_DISTANCE_PX = 50

export type MonthSwipeDirection = 'next' | 'previous'

/**
 * Maps the horizontal distance of a finished swipe to a month direction.
 * Dragging left goes to the next month; dragging right goes to the previous one.
 */
export function getMonthSwipeDirection(
  translationX: number,
): MonthSwipeDirection | null {
  if (translationX <= -SWIPE_MIN_DISTANCE_PX) {
    return 'next'
  }

  if (translationX >= SWIPE_MIN_DISTANCE_PX) {
    return 'previous'
  }

  return null
}
