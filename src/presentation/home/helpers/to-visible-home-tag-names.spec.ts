import {
  HOME_ENTRY_VISIBLE_TAG_LIMIT,
  toVisibleHomeTagNames,
} from '@/src/presentation/home/helpers/to-visible-home-tag-names'

describe('toVisibleHomeTagNames', () => {
  it('returns all names when they fit the visible limit', () => {
    expect(toVisibleHomeTagNames(['A', 'B'])).toEqual({
      names: ['A', 'B'],
      overflowCount: 0,
    })
  })

  it('keeps the first tags and reports the overflow count', () => {
    expect(toVisibleHomeTagNames(['A', 'B', 'C', 'D', 'E'])).toEqual({
      names: ['A', 'B', 'C'],
      overflowCount: 2,
    })
    expect(HOME_ENTRY_VISIBLE_TAG_LIMIT).toBe(3)
  })
})
