import { FC, type ReactNode } from 'react'
import { Animated, View } from 'react-native'

import type { HomeMonthFadeViewModel } from '@/src/presentation/home/components/home-month-fade/use-home-month-fade.viewModel'
import { homeMonthFadeStyles } from '@/src/presentation/home/components/home-month-fade/home-month-fade.styles'

type HomeMonthFadeViewProps = HomeMonthFadeViewModel & {
  children: ReactNode
}

export const HomeMonthFadeView: FC<HomeMonthFadeViewProps> = ({
  opacity,
  children,
}) => {
  return (
    <Animated.View style={[homeMonthFadeStyles.root, { opacity }]}>
      <View style={homeMonthFadeStyles.root}>{children}</View>
    </Animated.View>
  )
}
