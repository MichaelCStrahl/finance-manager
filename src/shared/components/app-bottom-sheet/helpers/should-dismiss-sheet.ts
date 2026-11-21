const DISMISS_DISTANCE_PX = 100
const DISMISS_VELOCITY_Y = 1.2
const MIN_DISTANCE_FOR_VELOCITY_PX = 24

export type ShouldDismissSheetParams = {
  translationY: number
  velocityY: number
}

export function shouldDismissSheet({
  translationY,
  velocityY,
}: ShouldDismissSheetParams): boolean {
  if (translationY >= DISMISS_DISTANCE_PX) {
    return true
  }

  if (
    velocityY >= DISMISS_VELOCITY_Y &&
    translationY >= MIN_DISTANCE_FOR_VELOCITY_PX
  ) {
    return true
  }

  return false
}
