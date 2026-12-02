import { FC, type ReactNode } from 'react'

import {
  useHomeMonthFadeViewModel,
  type HomeMonthFadeViewModelParams,
} from '@/src/presentation/home/components/home-month-fade/useHomeMonthFade.viewModel'
import { HomeMonthFadeView } from '@/src/presentation/home/components/home-month-fade/home-month-fade.view'

export type HomeMonthFadeProps = HomeMonthFadeViewModelParams & {
  children: ReactNode
}

export const HomeMonthFade: FC<HomeMonthFadeProps> = ({
  yearMonth,
  children,
}) => {
  const viewModel = useHomeMonthFadeViewModel({ yearMonth })

  return <HomeMonthFadeView {...viewModel}>{children}</HomeMonthFadeView>
}
