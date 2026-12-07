import { FC } from 'react'

import type { HomeCategoryBreakdownItem } from '@/src/presentation/home/helpers/to-home-category-breakdown'
import { toHomeCategoryItemPresentation } from '@/src/presentation/home/helpers/to-home-category-item-presentation'
import { HomeCategoryItemView } from '@/src/presentation/home/components/home-category-item/home-category-item.view'

type HomeCategoryItemProps = {
  item: HomeCategoryBreakdownItem
  onPress: (item: HomeCategoryBreakdownItem) => void
}

export const HomeCategoryItem: FC<HomeCategoryItemProps> = ({
  item,
  onPress,
}) => {
  const presentation = toHomeCategoryItemPresentation(item)

  return (
    <HomeCategoryItemView
      presentation={presentation}
      onPress={() => onPress(item)}
    />
  )
}
