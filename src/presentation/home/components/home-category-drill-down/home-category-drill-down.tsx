import { FC } from 'react'

import { formatCents } from '@/src/shared/utils/format-cents'

import { HomeCategoryDrillDownView } from '@/src/presentation/home/components/home-category-drill-down/home-category-drill-down.view'

type HomeCategoryDrillDownProps = {
  categoryName: string
  totalCents: number
  onPressBack: () => void
}

export const HomeCategoryDrillDown: FC<HomeCategoryDrillDownProps> = ({
  categoryName,
  totalCents,
  onPressBack,
}) => {
  const amountLabel = formatCents(totalCents)

  return (
    <HomeCategoryDrillDownView
      categoryName={categoryName}
      amountLabel={amountLabel}
      accessibilityLabel={`Voltar para categorias. ${categoryName}. ${amountLabel}.`}
      onPressBack={onPressBack}
    />
  )
}
