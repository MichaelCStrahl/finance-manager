import { getMonthSwipeDirection } from '@/src/presentation/home/helpers/get-month-swipe-direction'

describe('getMonthSwipeDirection', () => {
  it('returns next when the drag goes far enough to the left', () => {
    expect(getMonthSwipeDirection(-60)).toBe('next')
    expect(getMonthSwipeDirection(-50)).toBe('next')
  })

  it('returns previous when the drag goes far enough to the right', () => {
    expect(getMonthSwipeDirection(60)).toBe('previous')
    expect(getMonthSwipeDirection(50)).toBe('previous')
  })

  it('returns null when the drag is shorter than the minimum distance', () => {
    expect(getMonthSwipeDirection(-49)).toBeNull()
    expect(getMonthSwipeDirection(49)).toBeNull()
    expect(getMonthSwipeDirection(0)).toBeNull()
  })
})
