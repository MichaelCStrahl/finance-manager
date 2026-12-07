import { resolveSelectedHomeCategory } from '@/src/presentation/home/helpers/resolve-selected-home-category'
import type { HomeCategoryBreakdownItem } from '@/src/presentation/home/helpers/to-home-category-breakdown'

const breakdown: HomeCategoryBreakdownItem[] = [
  {
    categoryId: 'cat-1',
    categoryName: 'Custos fixos',
    totalCents: 1000,
    percent: 100,
    entryCount: 1,
    entries: [],
  },
]

describe('resolveSelectedHomeCategory', () => {
  it('returns null when no category is selected', () => {
    expect(resolveSelectedHomeCategory(breakdown, null)).toBeNull()
  })

  it('returns the matching category', () => {
    expect(resolveSelectedHomeCategory(breakdown, 'cat-1')).toEqual(
      breakdown[0],
    )
  })

  it('returns null when the selected id is missing', () => {
    expect(resolveSelectedHomeCategory(breakdown, 'missing')).toBeNull()
  })
})
