import { useEffect, useRef, type ReactNode } from 'react'
import { Animated, Dimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import type { AppDrawerItem } from '@/src/shared/components/app-drawer/app-drawer.types'

export type AppDrawerViewModelParams = {
  visible: boolean
  onClose: () => void
  title?: string
  items: AppDrawerItem[]
  activeKey: string
  onPressItem: (item: AppDrawerItem) => void
}

export type AppDrawerViewModel = {
  visible: boolean
  onClose: () => void
  title: string
  items: AppDrawerItem[]
  activeKey: string
  onPressItem: (item: AppDrawerItem) => void
  panelPaddingTop: number
  panelTranslateX: Animated.Value
  backdropOpacity: Animated.Value
}

const PANEL_WIDTH = Math.min(300, Dimensions.get('window').width * 0.82)

export const useAppDrawerViewModel = ({
  visible,
  onClose,
  title,
  items,
  activeKey,
  onPressItem,
}: AppDrawerViewModelParams): AppDrawerViewModel => {
  const insets = useSafeAreaInsets()
  const panelTranslateX = useRef(new Animated.Value(-PANEL_WIDTH)).current
  const backdropOpacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (!visible) {
      return
    }

    panelTranslateX.setValue(-PANEL_WIDTH)
    backdropOpacity.setValue(0)

    Animated.parallel([
      Animated.timing(panelTranslateX, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start()
  }, [visible, panelTranslateX, backdropOpacity])

  return {
    visible,
    onClose,
    title: title ?? 'Menu',
    items,
    activeKey,
    onPressItem,
    panelPaddingTop: Math.max(insets.top, 16) + 8,
    panelTranslateX,
    backdropOpacity,
  }
}
