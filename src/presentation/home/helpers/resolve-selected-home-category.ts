import type { HomeCategoryBreakdownItem } from '@/src/presentation/home/helpers/to-home-category-breakdown'

export function resolveSelectedHomeCategory(
  categoryBreakdown: HomeCategoryBreakdownItem[],
  selectedCategoryId: string | null,
): HomeCategoryBreakdownItem | null {
  if (selectedCategoryId == null) {
    return null
  }

  return (
    categoryBreakdown.find((item) => item.categoryId === selectedCategoryId) ??
    null
  )
}
