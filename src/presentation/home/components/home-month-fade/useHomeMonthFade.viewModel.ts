import { useEffect, useRef } from 'react'
import { Animated } from 'react-native'

export type HomeMonthFadeViewModelParams = {
  yearMonth: string
}

export type HomeMonthFadeViewModel = {
  opacity: Animated.Value
}

export const useHomeMonthFadeViewModel = ({
  yearMonth,
}: HomeMonthFadeViewModelParams): HomeMonthFadeViewModel => {
  const opacity = useRef(new Animated.Value(1)).current
  const isFirstRenderRef = useRef(true)

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false
      return
    }

    opacity.setValue(0.25)

    Animated.timing(opacity, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start()
  }, [yearMonth, opacity])

  return { opacity }
}
